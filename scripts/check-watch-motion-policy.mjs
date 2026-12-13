#!/usr/bin/env node
// Source-level guard for the watchOS companion's motion and Morse output policy
// (docs/proposals/watchos-companion.md, docs/accessibility.md "Reduced motion"):
//   * Reduce Motion removes ornamental animation;
//   * Morse never needs a flashing beacon (haptics, tone and text only);
//   * Morse output is cancelled on exit and inactivity.
//
// The watch app currently has no animation and no Reduce Motion branch, so the
// guard is deliberately conservative: it rejects the known animation, loop and
// visual-state constructs listed below in every Swift file of the CanadianHamWatch
// target until an explicit Reduce Motion policy is designed and added to this
// checker together with fixtures. A Reduce Motion reference does not exempt a
// construct.
//
// Comments and string-literal text are removed before matching (code inside
// string interpolations is kept), so neither can hide or fake a finding.
//
// Coverage (heuristic token scan, not a proof):
//   Motion, all watch sources: SwiftUI withAnimation/withTransaction, any .animation
//     or .transaction member (call, trailing closure or assignment such as
//     `$0.animation = ...`), Transaction/Animation values and curves (including
//     .linear), repeatForever/repeatCount,
//     transitions, content transitions, symbol effects, matchedGeometryEffect,
//     phase/keyframe animators, scroll transitions, TimelineView, Canvas,
//     Animatable/animatableData, Timer, Core Animation/CADisplayLink, UIKit-style
//     animate(withDuration:), SpriteKit/SceneKit views.
//   Backtick-escaped member names are normalised to plain names before matching, so
//     every family below applies to both spellings. A backtick identifier is lexed as one
//     same-line token, so raw identifiers with punctuation (Swift 6.2+, for example
//     `a/*`) cannot open a fake comment or string; an unterminated backtick is ignored.
//   Modifier families (transition/effect modifiers and the Morse style modifiers) match
//     the member name followed by `(` or a trailing `{`, with whitespace or newlines
//     allowed around the dot and before the bracket, so `.background { ... }` and
//     `.scrollTransition { ... }` are caught while longer names such as
//     `.backgroundColorName` or key paths such as `\.offset` are not.
//   Visual beacon, WatchMorse*.swift: colour/opacity/shape/overlay/brightness
//     style modifiers, Color, shapes, Image and Canvas, so Morse state cannot drive
//     a visible blink. Other files may not reference the playback controller, the output
//     driver or protocol, or the scheduler, scheduled-work and haptic-cooldown types its
//     initialiser takes, so playback state cannot be rendered or driven elsewhere (the
//     direct injected types only, not a type-graph analysis).
//   Lifecycle: WatchMorseView must call playback.cancel() from onDisappear, from the
//     scenePhase change when the phase is not .active, and from the settings change.
//     The controller behaviour itself is covered by the deterministic WatchMorseTests
//     cancellation tests, which this script does not replace.
//   Scope: the guard reads the CanadianHamWatch sources in apps/apple/project.yml and
//     fails if a Swift source outside Platforms/watchOS is added to the target.
//
// Not covered: system-provided animation inside stock controls (for example the
// indeterminate ProgressView), custom drawing that avoids the listed tokens, Swift
// package code, animation built by indirection (aliases, extensions, string-keyed
// APIs), repeated updates driven by Task.sleep loops, and conditional compilation
// other than literal `#if false`. The scan is token-based, not a Swift AST or
// control-flow analysis: a lifecycle hook is accepted when its body contains the
// required tokens, so dead or conditional branches inside a hook (`if false { ... }`,
// an `else` arm) are not detected, and only the first matching hook in
// WatchMorseView.swift is inspected. Likewise conditional text or layout driven by
// new playback state (for example `Text(flag ? "x" : " ")`) uses no listed visual
// token and is not detected. Reviewers remain responsible for those.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const WATCH_SOURCE_DIR = "apps/apple/Platforms/watchOS";
const PROJECT_YML = "apps/apple/project.yml";
const MORSE_VIEW = "WatchMorseView.swift";
const REQUIRED_FILES = [MORSE_VIEW, "WatchMorsePlayback.swift", "WatchMorseOutputDriver.swift", "WatchMorseDrill.swift"];
const ALLOWED_TARGET_SOURCE_PATHS = [
  "Platforms/watchOS",
  "../../content/generated/basic-2025-07-15",
  "../../content/explanations",
  "CanadianHam/Resources/Localizable.xcstrings",
];

// Removes comments and string literal text and blanks the backticks of escaped
// identifiers in code (`x.`animation`` scans as `x. animation `; punctuation inside a
// raw identifier is blanked and never starts a comment or string); keeps newlines,
// quotes and interpolation code. Handles nested block comments, raw (#"..."#) and
// multi-line strings.
export function stripSwift(source) {
  let out = "";
  let i = 0;

  function blank(text) {
    return text.replace(/[^\n]/g, " ");
  }

  function scanString(hashes, multiline) {
    const closing = (multiline ? '"""' : '"') + "#".repeat(hashes);
    const escape = "\\" + "#".repeat(hashes);
    while (i < source.length) {
      if (source.startsWith(closing, i)) {
        out += closing;
        i += closing.length;
        return;
      }
      if (source.startsWith(escape, i)) {
        if (source[i + escape.length] === "(") {
          out += blank(escape) + "(";
          i += escape.length + 1;
          scanCode(true);
        } else {
          out += blank(source.slice(i, i + escape.length + 1));
          i += escape.length + 1;
        }
        continue;
      }
      if (!multiline && source[i] === "\n") return;
      out += source[i] === "\n" ? "\n" : " ";
      i += 1;
    }
  }

  function scanCode(interpolation) {
    let depth = 1;
    while (i < source.length) {
      const c = source[i];
      if (source.startsWith("//", i)) {
        const end = source.indexOf("\n", i);
        const stop = end === -1 ? source.length : end;
        out += blank(source.slice(i, stop));
        i = stop;
      } else if (source.startsWith("/*", i)) {
        let level = 0;
        const start = i;
        do {
          if (source.startsWith("/*", i)) { level += 1; i += 2; }
          else if (source.startsWith("*/", i)) { level -= 1; i += 2; }
          else i += 1;
        } while (level > 0 && i < source.length);
        out += blank(source.slice(start, i));
      } else if (c === "`") {
        // Escaped identifier (`animation`) is one token up to its closing backtick on the
        // same line: its text is never read as comment, string or bracket syntax (Swift
        // raw identifiers may contain /*, */, // and quotes). The delimiters are blanked
        // and a plain name stays visible so every rule sees it; any other content is
        // blanked. A backtick with no closing backtick before the end of the line (or
        // with a backslash first, which Swift rejects) is blanked alone and scanning
        // continues, so a malformed token cannot mask the rest of the source.
        const close = source.slice(i + 1).search(/[`\n\\]/);
        if (close !== -1 && source[i + 1 + close] === "`") {
          const name = source.slice(i + 1, i + 1 + close);
          out += " " + (/^[\p{L}\p{N}_]*$/u.test(name) ? name : " ".repeat(name.length)) + " ";
          i += close + 2;
        } else {
          out += " ";
          i += 1;
        }
      } else if (c === '"' || c === "#") {
        let hashes = 0;
        while (source[i + hashes] === "#") hashes += 1;
        if (source[i + hashes] === '"') {
          const multiline = source.startsWith('"""', i + hashes);
          const opening = "#".repeat(hashes) + (multiline ? '"""' : '"');
          out += opening;
          i += opening.length;
          scanString(hashes, multiline);
        } else {
          out += c;
          i += 1;
        }
      } else {
        if (interpolation) {
          if (c === "(") depth += 1;
          if (c === ")") {
            depth -= 1;
            if (depth === 0) { out += c; i += 1; return; }
          }
        }
        out += c;
        i += 1;
      }
    }
  }

  scanCode(false);
  return out;
}

const MOTION_RULES = [
  ["SwiftUI animation call", /\b(?:withAnimation|withTransaction|Transaction)\b|\.\s*(?:animation|transaction)\b/],
  ["Animation value or curve", /\bAnimation\b|\.\s*(?:repeatForever|repeatCount|linear|easeIn|easeOut|easeInOut|spring|bouncy|snappy|smooth|interpolatingSpring|interactiveSpring|timingCurve)\b/],
  ["transition or effect modifier", /\bAnyTransition\b|\.\s*(?:transition|contentTransition|symbolEffect|matchedGeometryEffect|phaseAnimator|keyframeAnimator|scrollTransition|navigationTransition)\s*[({]/],
  ["animator or timeline view", /\b(?:PhaseAnimator|KeyframeAnimator|TimelineView|TimelineSchedule|Canvas)\b/],
  ["animatable shape or data", /\b(?:Animatable|animatableData|AnimatablePair)\b/],
  ["timer-driven updates", /\bTimer\b/],
  ["Core Animation or display link", /\b(?:CAAnimation|CABasicAnimation|CAKeyframeAnimation|CASpringAnimation|CAAnimationGroup|CATransition|CADisplayLink|CAEmitterLayer|CAReplicatorLayer|CAMediaTimingFunction)\b|\.\s*animate\s*[({]/],
  ["SpriteKit or SceneKit view", /\b(?:SKView|SKScene|SKAction|SCNView|SCNScene|SCNAction)\b/],
  ["disabled code block", /^\s*#if\s+(?:false|0)\b/],
];

const MORSE_VISUAL_RULES = [
  ["visual style modifier in Morse code", /\.\s*(?:opacity|background|foregroundColor|foregroundStyle|tint|overlay|border|colorMultiply|brightness|contrast|saturation|hueRotation|colorInvert|blur|hidden|shadow|scaleEffect|rotationEffect|offset|clipShape|mask|compositingGroup)\s*[({]/],
  ["colour, shape or image in Morse code", /\b(?:Color|UIColor|Circle|Rectangle|RoundedRectangle|Capsule|Ellipse|Path|Shape|Image|Canvas)\b/],
];

// The playback controller and the types its initialiser accepts or returns (output,
// scheduler, scheduled work, haptic cooldown) are Morse infrastructure; a conformer or
// user outside WatchMorse files could render playback state visually.
const MORSE_ISOLATION_RULE = ["Morse playback or output type used outside WatchMorse files", /\b(?:WatchMorsePlayback|WatchMorseOutputDriver|WatchMorseOutput|WatchMorseScheduler|WatchMorseScheduledWork|WatchMorseLiveScheduler|WatchMorseHapticCooldown)\b/];

// Returns the text between the braces that open at `source[open]`.
function balancedBody(source, open) {
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    if (source[i] === "{") depth += 1;
    if (source[i] === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open + 1, i);
    }
  }
  return undefined;
}

function hookBody(code, opening) {
  const match = opening.exec(code);
  return match ? balancedBody(code, match.index + match[0].length - 1) : undefined;
}

const CANCEL_CALL = /\bplayback\s*\??\s*\.cancel\s*\(\s*\)/;
const LIFECYCLE_HOOKS = [
  ["exit: onDisappear must cancel playback", /\.onDisappear\s*\{/, [CANCEL_CALL]],
  ["inactivity: onChange(of: scenePhase) must cancel playback when the phase is not .active", /\.onChange\s*\(\s*of:\s*scenePhase\s*\)\s*\{/, [/\bphase\s*!=\s*\.active\b/, CANCEL_CALL]],
  ["settings change must cancel playback", /\.onChange\s*\(\s*of:\s*settings\s*\)\s*\{/, [CANCEL_CALL]],
];

// Rules run over the whole stripped file so that `\s` also covers a newline between a
// member and its call parentheses or trailing closure. A finding is reported at the
// first non-blank character of the match.
function lineViolations(file, code, rules) {
  const lines = code.split("\n");
  return rules.flatMap(([name, pattern]) =>
    [...code.matchAll(new RegExp(pattern.source, "gm"))].map((match) => {
      const at = match.index + match[0].length - match[0].trimStart().length;
      const line = code.slice(0, at).split("\n").length;
      return `${file}:${line}: ${name}: ${lines[line - 1].trim()}`;
    }));
}

// Lines after `start` that belong to the block opened at `indent`: blank and comment
// lines are skipped, and the block ends at the next other line indented `indent` or less.
function blockLines(lines, start, indent) {
  const body = [];
  for (const line of lines.slice(start + 1)) {
    if (/^\s*(?:#.*)?$/.test(line)) continue;
    if (line.length - line.trimStart().length <= indent) break;
    body.push(line);
  }
  return body;
}

function checkTargetSources(projectYml) {
  const lines = projectYml.split(/\r?\n/);
  const target = lines.findIndex((line) => /^ {2}CanadianHamWatch:\s*$/.test(line));
  if (target === -1) return ["project.yml: CanadianHamWatch target not found"];
  const targetLines = blockLines(lines, target, 2);
  const sourcesAt = targetLines.findIndex((line) => /^ {4}sources:\s*$/.test(line));
  if (sourcesAt === -1) return ["project.yml: CanadianHamWatch sources not found"];
  const problems = [];
  const paths = [];
  // Only the `- path: <value>` block form is understood; any other entry form
  // (string shorthand, flow mapping) could add Swift sources unseen. Quoted paths
  // are captured with their quotes and fail the allowlist below.
  for (const entry of blockLines(targetLines, sourcesAt, 4).filter((line) => /^ {6}-/.test(line))) {
    const path = entry.match(/^ {6}- path: (\S+)\s*$/)?.[1];
    if (path === undefined) problems.push(`project.yml: unsupported CanadianHamWatch source entry "${entry.trim()}"; use the "- path:" form or extend this guard`);
    else paths.push(path);
  }
  if (!paths.includes("Platforms/watchOS")) problems.push("project.yml: CanadianHamWatch no longer compiles Platforms/watchOS");
  for (const path of paths.filter((entry) => !ALLOWED_TARGET_SOURCE_PATHS.includes(entry))) {
    problems.push(`project.yml: CanadianHamWatch source ${path} is not covered by this guard; extend the guard before adding it`);
  }
  return problems;
}

// files: Map of file name -> Swift source for the CanadianHamWatch target.
export function checkWatchSources(files, projectYml) {
  const problems = checkTargetSources(projectYml);
  for (const name of REQUIRED_FILES) {
    if (!files.has(name)) problems.push(`${name}: expected watch source is missing; update this guard if it was renamed`);
  }
  const stripped = new Map([...files].map(([name, source]) => [name, stripSwift(source)]));
  for (const [name, code] of stripped) {
    const isMorse = basename(name).startsWith("WatchMorse");
    problems.push(...lineViolations(name, code, MOTION_RULES));
    problems.push(...lineViolations(name, code, isMorse ? MORSE_VISUAL_RULES : [MORSE_ISOLATION_RULE]));
  }
  const view = stripped.get(MORSE_VIEW);
  if (view !== undefined) {
    for (const [description, opening, requirements] of LIFECYCLE_HOOKS) {
      const body = hookBody(view, opening);
      if (body === undefined) problems.push(`${MORSE_VIEW}: missing hook, ${description}`);
      else if (!requirements.every((pattern) => pattern.test(body))) problems.push(`${MORSE_VIEW}: hook does not satisfy policy, ${description}`);
    }
  }
  return problems;
}

function loadFiles() {
  const dir = join(root, WATCH_SOURCE_DIR);
  assert.ok(existsSync(dir), `${WATCH_SOURCE_DIR} must exist`);
  const files = new Map();
  const walk = (current, prefix) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(join(current, entry.name), `${prefix}${entry.name}/`);
      else if (entry.name.endsWith(".swift")) files.set(`${prefix}${entry.name}`, readFileSync(join(current, entry.name), "utf8"));
    }
  };
  walk(dir, "");
  return files;
}

function selfTest(files, projectYml) {
  const live = checkWatchSources(files, projectYml);
  assert.deepEqual(live, [], `live sources must pass before fixtures run: ${live.join("; ")}`);
  const view = files.get(MORSE_VIEW);
  const withFile = (name, source) => new Map([...files, [name, source]]);
  const mutate = (name, from, to) => {
    const source = files.get(name);
    assert.ok(source.includes(from), `Fixture anchor missing in ${name}: ${from}`);
    return withFile(name, source.replace(from, to));
  };
  const rejects = (name, candidate, expected, yml = projectYml) => {
    const result = checkWatchSources(candidate, yml);
    assert.ok(result.some((problem) => expected.test(problem)), `${name}: expected ${expected} in ${JSON.stringify(result)}`);
  };
  const accepts = (name, candidate) => {
    assert.deepEqual(checkWatchSources(candidate, projectYml), [], name);
  };

  // Stripping: comments and strings are inert, interpolation code is not.
  assert.ok(!/withAnimation|x/.test(stripSwift('let a = "x" // withAnimation\n')) && stripSwift('let a = "x"').startsWith('let a = "'));
  assert.ok(!/Animation/.test(stripSwift('/* outer /* withAnimation */ still comment */ let a = 1')));
  assert.ok(!/Animation/.test(stripSwift('let a = #"raw "quoted" withAnimation"# + """\nmulti withAnimation\n"""')));
  assert.ok(/withAnimation/.test(stripSwift('Text("\\(withAnimation { 1 })")')));
  assert.equal(stripSwift('a\n"""\nb\n"""\nc').split("\n").length, 5, "Line numbers survive multi-line strings");

  // Motion: each construct is rejected in a non-Morse file and in the Morse view.
  const motion = [
    "withAnimation(.default) { value.toggle() }",
    "Text(\"x\").animation(.default, value: value)",
    "let curve = Animation.linear",
    "Text(\"x\").transition(.slide)",
    "Text(\"x\").symbolEffect(.pulse)",
    "x.repeatForever(autoreverses: true)",
    "TimelineView(.animation) { _ in Text(\"x\") }",
    "Canvas { _, _ in }",
    "let t = Timer.publish(every: 0.5, on: .main, in: .common)",
    "let a = CABasicAnimation(keyPath: \"opacity\")",
    "UIView.animate(withDuration: 0.3) {}",
    "var animatableData: Double",
    "let s = SKScene()",
    "#if false\nlet x = 1\n#endif",
    "Text(\"\\(withAnimation { 1 })\")",
    "x.contentTransition(.numericText())",
    "x.transaction { $0.animation = .linear(duration: 0.3) }",
    "var t = Transaction(); t.animation = .default",
    "x.animation = nil",
    "let curve: Animation = .linear(duration: 1)",
    "withTransaction(t) { value.toggle() }",
    "x.transaction { t in t.disablesAnimations = true }",
    "let t = Transaction()",
    "x.foo(.linear)",
  ];
  for (const snippet of motion) {
    rejects(`motion in non-Morse file: ${snippet}`, withFile("WatchHomeView.swift", `struct V {\n${snippet}\n}\n`), /WatchHomeView\.swift:\d+: /);
    rejects(`motion in Morse view: ${snippet}`, withFile(MORSE_VIEW, `${view}\n${snippet}\n`), new RegExp(`${MORSE_VIEW}:\\d+: `));
  }

  // Visual beacon: Morse files may not drive visible state.
  const beacon = [
    "Text(\"x\").opacity(playback.isPlaying ? 1 : 0)",
    "Text(\"x\").background(playback.isPlaying ? Color.white : Color.black)",
    "Text(\"x\").foregroundStyle(.white)",
    "Circle().fill(.white)",
    "Image(systemName: \"circle.fill\")",
    "Text(\"x\").overlay(Rectangle())",
    "Text(\"x\").brightness(1)",
    "Text(\"x\").hidden()",
  ];
  // Each modifier alone (no other blocked token) in call, spaced, trailing-closure and
  // newline-separated forms.
  const modifierForms = ["opacity", "background", "overlay", "mask", "foregroundStyle", "hidden"].flatMap((name) => [
    `Text("x").${name}(1)`,
    `Text("x").${name} (1)`,
    `Text("x").${name} { Text("y") }`,
    `Text("x")\n  .${name}\n  { Text("y") }`,
    `Text("x")\n  . ${name} { Text("y") }`,
    `view?.${name} { Text("y") }`,
  ]);
  for (const snippet of modifierForms) {
    rejects(`style modifier in Morse view: ${snippet}`, withFile(MORSE_VIEW, `${view}\nlet v = ${snippet}\n`), /visual style modifier/);
    rejects(`style modifier in Morse driver: ${snippet}`, mutate("WatchMorseOutputDriver.swift", "import", `let v = ${snippet}\nimport`), /visual style modifier/);
  }
  const transitionForms = ["scrollTransition", "transition", "contentTransition", "symbolEffect", "matchedGeometryEffect", "phaseAnimator", "keyframeAnimator", "navigationTransition"].flatMap((name) => [
    `Text("x").${name}(1)`,
    `Text("x").${name} { content, phase in content }`,
    `Text("x")\n  .${name}\n  { content in content }`,
    `Text("x")\n  . ${name} { content in content }`,
  ]);
  for (const snippet of transitionForms) {
    rejects(`transition modifier in non-Morse file: ${snippet}`, withFile("WatchHomeView.swift", `struct V {\nlet v = ${snippet}\n}\n`), /transition or effect modifier/);
    rejects(`transition modifier in Morse view: ${snippet}`, withFile(MORSE_VIEW, `${view}\nlet v = ${snippet}\n`), /transition or effect modifier/);
  }
  for (const snippet of beacon) {
    rejects(`beacon in Morse view: ${snippet}`, withFile(MORSE_VIEW, `${view}\n${snippet}\n`), /visual style|colour, shape or image/);
    rejects(`beacon in Morse driver: ${snippet}`, mutate("WatchMorseOutputDriver.swift", "import", `${snippet}\nimport`), /visual style|colour, shape or image/);
  }
  // An external conformer can render output state outside the WatchMorse visual rules;
  // none of these snippets matched the previous isolation rule or any other rule.
  const externalConformers = [
    "final class WatchBeaconOutput: WatchMorseOutput {\n  var lit = false\n  func stop() { lit = false }\n}",
    "struct WatchBeaconView: View {\n  let output: any WatchMorseOutput\n  var body: some View { Text(\"x\").opacity(1) }\n}",
    "struct WatchBeaconScheduler: WatchMorseScheduler {}",
    "let work: any WatchMorseScheduledWork",
    "let scheduler = WatchMorseLiveScheduler()",
    "let cooldown = WatchMorseHapticCooldown.device",
  ];
  for (const snippet of externalConformers) {
    const candidate = withFile("WatchBeaconView.swift", `${snippet}\n`);
    rejects(`Morse infrastructure type outside WatchMorse files: ${snippet}`, candidate, /WatchBeaconView\.swift:\d+: Morse playback or output type used outside WatchMorse files/);
    const previousRule = /\b(?:WatchMorsePlayback|WatchMorseOutputDriver)\b/;
    assert.ok(!previousRule.test(stripSwift(snippet)), `Fixture must not match the previous isolation rule: ${snippet}`);
    assert.deepEqual(checkWatchSources(candidate, projectYml).filter((problem) => !/outside WatchMorse files/.test(problem)), [], `Only the isolation rule applies: ${snippet}`);
  }
  accepts("Morse routing view and longer names outside WatchMorse files", withFile("WatchHomeView.swift", [
    "struct Home { var destination: some View { WatchMorseView(settings: $settings) } }",
    "let a: WatchMorseOutputKind, b = WatchMorseSchedulerName(), c: WatchMorseScheduledWorkItem",
    "// final class X: WatchMorseOutput { } WatchMorseLiveScheduler WatchMorseHapticCooldown",
    'let s = "WatchMorseOutput WatchMorseScheduler WatchMorsePlayback"',
    "",
  ].join("\n")));
  accepts("Morse conformer inside a WatchMorse file", withFile("WatchMorseExtra.swift", "final class WatchMorseSilentOutput: WatchMorseOutput { func stop() {} }\n"));
  rejects("Morse playback used by another view", withFile("WatchHomeView.swift", "let p = WatchMorsePlayback(output: o)\n"), /outside WatchMorse files/);

  // Escaped identifiers: delimiters are blanked in code only and positions are kept.
  assert.equal(stripSwift("x.`animation`(1)"), "x. animation (1)");
  assert.equal(stripSwift("a\nx.`b`\n"), "a\nx. b \n");
  assert.ok(!/animation/i.test(stripSwift("// x.`animation`\nlet s = \"`animation`\"")));
  assert.ok(/\banimation\b/.test(stripSwift('Text("\\(x.`animation`)")')));
  const escapedForms = (name) => [
    `Text("x").\`${name}\`(1)`,
    `Text("x").\`${name}\` (1)`,
    `Text("x").\`${name}\` { Text("y") }`,
    `Text("x")\n  .\`${name}\`\n  { Text("y") }`,
    `Text("x")\n  . \`${name}\` { Text("y") }`,
    `view?.\`${name}\` { Text("y") }`,
  ];
  for (const name of ["background", "overlay", "mask"]) {
    for (const snippet of escapedForms(name)) {
      rejects(`escaped style modifier in Morse view: ${snippet}`, withFile(MORSE_VIEW, `${view}\nlet v = ${snippet}\n`), /visual style modifier/);
    }
  }
  for (const name of ["animation", "transaction"]) {
    for (const snippet of escapedForms(name)) {
      rejects(`escaped animation member in non-Morse file: ${snippet}`, withFile("WatchHomeView.swift", `struct V {\nlet v = ${snippet}\n}\n`), /SwiftUI animation call/);
    }
  }
  for (const snippet of escapedForms("scrollTransition")) {
    rejects(`escaped transition modifier in non-Morse file: ${snippet}`, withFile("WatchHomeView.swift", `struct V {\nlet v = ${snippet}\n}\n`), /transition or effect modifier/);
  }
  rejects("escaped animation member in string interpolation", withFile("WatchHomeView.swift", 'let s = "\\(x.`animation`(1))"\n'), /SwiftUI animation call/);
  accepts("escaped names in comments and strings", withFile("WatchMorseDrill.swift", `${files.get("WatchMorseDrill.swift")}
// x.\`animation\`(1) and .\`background\` { }
/* .\`scrollTransition\` { } */
let s = "x.\`animation\`(1) .\`overlay\` { } .\`mask\`(1)"
`));
  accepts("escaped longer names and key paths", withFile("WatchMorseDrill.swift", `${files.get("WatchMorseDrill.swift")}
let a = x.\`backgroundName\` { 1 }
let b = x.\`animationName\`(1)
let c = x.\`maskLayer\`(1)
let d = x.\`scrollTransitionPhase\` { 1 }
let e = x.\`transactionKind\`(1)
let f = ForEach(items, id: \\.\`offset\`) { $0 }
`));

  // Raw identifiers (Swift 6.2+) with comment/string punctuation are one token.
  const rawNames = ["a/*", "*/b", 'q"uote', "s//lash", "p)aren", "b{race", "sp ace"];
  assert.equal(stripSwift("let `a/*` = 1\nx.`animation`(1)\nlet `*/b` = 2"), `let ${" ".repeat(5)} = 1\nx. animation (1)\nlet ${" ".repeat(5)} = 2`);
  assert.equal(stripSwift("`oops\nx.animation(1)"), " oops\nx.animation(1)", "Unterminated backtick must not mask later lines");
  assert.equal(stripSwift("`a\\b` x.animation"), " a\\b  x.animation", "Backslash is not valid inside a raw identifier");
  const realCalls = [
    ["animation", "WatchHomeView.swift", /SwiftUI animation call/],
    ["scrollTransition", "WatchHomeView.swift", /transition or effect modifier/],
    ["background", MORSE_VIEW, /visual style modifier/],
  ];
  for (const raw of rawNames) {
    for (const [member, file, expected] of realCalls) {
      for (const snippet of [
        `let \`${raw}\` = 1\nText("x").${member} { Text("y") }`,
        `Text("x").\`${member}\` { Text("y") }\nlet \`${raw}\` = 1`,
        `let \`${raw}\` = Text("x").\`${member}\`(1)`,
        `let \`${raw}\` = 1; let \`${raw}\` = 2\nText("x").${member}(1)`,
      ]) {
        const candidate = file === MORSE_VIEW ? withFile(file, `${view}\n${snippet}\n`) : withFile(file, `struct V {\n${snippet}\n}\n`);
        rejects(`${member} next to raw identifier ${raw}: ${snippet}`, candidate, expected);
      }
    }
  }
  rejects("real call after unterminated backtick", withFile("WatchHomeView.swift", "let a = `oops\nText(\"x\").animation(.default)\n"), /SwiftUI animation call/);
  rejects("real call between an unterminated backtick and a later backtick", withFile("WatchHomeView.swift", "let a = `oops\nText(\"x\").animation(.default)\nlet `b` = 1\n"), /SwiftUI animation call/);
  rejects("real call inside interpolation after raw identifier", withFile("WatchHomeView.swift", 'let s = "\\(`a)b` + x.animation(1))"\n'), /SwiftUI animation call/);
  accepts("raw identifiers alone, in comments and in strings", withFile("WatchMorseDrill.swift", `${files.get("WatchMorseDrill.swift")}
${rawNames.map((raw, index) => `let \`${raw}\`${index} = 1`.replace(`\`${index}`, `${index}\``)).join("\n")}
func \`has "quote" // slash\`() {}
// \`a/*\` x.animation(1) \`*/b\`
let s = "\`a/*\` .animation(1) \`*/b\`"
let e = x.\`backgroundName/*\`(1)
`));

  // Comments and string text alone neither trigger nor satisfy the guard.
  accepts("forbidden tokens in comments and strings", withFile("WatchHomeView.swift", [
    "// withAnimation(.default) { } and .animation(.easeIn)",
    "/* TimelineView Canvas Timer CABasicAnimation */",
    'let a = "withAnimation .repeatForever Circle() .opacity(0)"',
    'let b = """\nTimelineView\n#if false\n"""',
    "",
  ].join("\n")));
  accepts("forbidden tokens in Morse comments and strings", withFile("WatchMorseDrill.swift", `${files.get("WatchMorseDrill.swift")}\n// Color.white .opacity(0) Image(systemName: "x")\nlet text = "Circle() .background(Color.red)"\n`));
  accepts("longer member names, key paths and comments/strings around the modifier families", withFile("WatchMorseDrill.swift", `${files.get("WatchMorseDrill.swift")}
let a = x.backgroundName { 1 }
let b = x.maskLayer(1)
let c = x.overlayCount { 1 }
let d = x.opacityLevel(2)
let e = ForEach(items, id: \\.offset) { $0 }
// .background { } .overlay { } .mask { } .opacity(1)
let f = "x.background { } .overlay { } .mask { }"
`));
  accepts("longer member names and comments/strings around transition modifiers", withFile("WatchHomeView.swift", `struct V {
let a = x.scrollTransitionPhase { 1 }
let b = x.transitionName(1)
let c = x.symbolEffectCount { 1 }
// .scrollTransition { } .transition(.slide)
let d = ".scrollTransition { } .transition { }"
}
`));
  rejects("onDisappear cancel only in a comment", mutate(MORSE_VIEW, ".onDisappear { playback?.cancel() }", ".onDisappear { /* playback?.cancel() */ }"), /onDisappear must cancel/);
  rejects("onDisappear cancel only in a string", mutate(MORSE_VIEW, ".onDisappear { playback?.cancel() }", '.onDisappear { _ = "playback?.cancel()" }'), /onDisappear must cancel/);

  // Lifecycle hooks: removal and weakening are rejected.
  rejects("onDisappear hook removed", mutate(MORSE_VIEW, ".onDisappear { playback?.cancel() }", ""), /missing hook, exit/);
  rejects("onDisappear no longer cancels", mutate(MORSE_VIEW, ".onDisappear { playback?.cancel() }", ".onDisappear { textRequested = false }"), /onDisappear must cancel/);
  rejects("scenePhase hook removed", mutate(MORSE_VIEW, "if phase != .active { playback?.cancel() }", ""), /inactivity: onChange\(of: scenePhase\)/);
  rejects("scenePhase cancels only when active", mutate(MORSE_VIEW, "if phase != .active", "if phase == .active"), /inactivity: onChange\(of: scenePhase\)/);
  rejects("scenePhase observer removed", mutate(MORSE_VIEW, ".onChange(of: scenePhase)", ".onChange(of: locale)"), /missing hook, inactivity/);
  rejects("settings change no longer cancels", mutate(MORSE_VIEW, "            playback?.cancel()\n            if settings.hasOutput", "            if settings.hasOutput"), /settings change must cancel/);

  // Scope: a renamed Morse file or a new Swift source outside the scanned folder cannot bypass the guard.
  const renamed = new Map([...files].filter(([name]) => name !== MORSE_VIEW));
  rejects("Morse view missing", renamed, /WatchMorseView\.swift: expected watch source is missing/);
  const extra = projectYml.replace("      - path: Platforms/watchOS\n", "      - path: Platforms/watchOS\n      - path: Shared/Settings.swift\n");
  assert.notEqual(extra, projectYml, "Fixture must add a source path");
  for (const [name, entry, expected] of [
    ["string shorthand", "      - Shared\n", /unsupported/],
    ["flow mapping", "      - {path: Shared/Settings.swift}\n", /unsupported/],
    ["quoted path", '      - path: "Shared/Settings.swift"\n', /is not covered/],
    ["shorthand after a blank line", "\n      - Shared\n", /unsupported/],
    ["shorthand after a comment line", "# unindented comment\n      - Shared\n", /unsupported/],
    ["shorthand after an indented comment", "    # comment\n      - Shared\n", /unsupported/],
  ]) {
    const shorthand = projectYml.replace("      - path: Platforms/watchOS\n", `      - path: Platforms/watchOS\n${entry}`);
    assert.notEqual(shorthand, projectYml, "Fixture must add a source entry");
    rejects(`${name} source entry added to the watch target`, files, expected, shorthand);
  }
  rejects("shared Swift source added to the watch target", files, /Shared\/Settings\.swift is not covered/, extra);
  const dropped = projectYml.replace("      - path: Platforms/watchOS\n", "");
  rejects("Platforms/watchOS dropped from the watch target", files, /no longer compiles Platforms\/watchOS/, dropped);

  console.log(`Watch motion policy self-test passed (${motion.length} motion, ${beacon.length} beacon, lifecycle, comment/string and scope fixtures).`);
}

if (process.argv.includes("--self-test") || process.argv.length <= 2) {
  const files = loadFiles();
  const projectYml = readFileSync(join(root, PROJECT_YML), "utf8");
  if (process.argv.includes("--self-test")) selfTest(files, projectYml);
  else {
    const problems = checkWatchSources(files, projectYml);
    if (problems.length > 0) {
      console.error(`Watch motion policy violations:\n${problems.map((problem) => `  ${problem}`).join("\n")}`);
      console.error("Animation needs an explicit Reduce Motion policy and Morse must stay non-flashing; update docs and this guard together.");
      process.exit(1);
    }
    console.log(`Watch motion policy holds for ${files.size} watch sources (no listed animation or visual-flash constructs; Morse lifecycle cancellation hooks present).`);
  }
} else {
  console.error("Usage: check-watch-motion-policy.mjs [--self-test]");
  process.exit(2);
}
