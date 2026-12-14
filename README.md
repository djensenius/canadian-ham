# canadian-ham

`canadian-ham` is a Canadian Amateur Radio Operator Certificate, Basic Qualification learning system. The planned product is a static web app plus an offline Apple app for iPhone, iPad, Mac, Apple TV, and Apple Vision Pro with OS 27 minimums. Both apps use the same platform-neutral lessons, question data, explanations, schemas, and fixtures.

## Release status notice

This repository contains ISED question-bank and reference material. Per the TASK-1.7 notes, GitHub reported it as public on 2026-11-03; agents must not change visibility. Publishing the web app, distributing app builds and any other release step stay gated: see [release readiness](docs/release/readiness.md) for the dated owner decisions of 2026-12-13 (owner attestation of ISED permission, history kept, manual device checks waived) and the open gates, and [docs/content-licensing.md](docs/content-licensing.md) for the permission record and public-release gate.

## Layout

```text
canadian-ham/
  apps/
    web/                  Static Vite + React + TypeScript web app (future)
    apple/                SwiftUI multiplatform Apple app (future)
  content/
    sources/ised/         Verbatim ISED source artifacts only
    generated/            Importer-generated normalized JSON only
    lessons/              Original platform-neutral lessons
    explanations/         Original explanations by question ID
    reference/            Reference metadata and permitted bundled assets
  fixtures/
    engine/               Language-neutral engine fixtures
    importer/             Importer validation fixtures
  packages/
    content-tools/        TypeScript importer and validation tooling
    engine-ts/            TypeScript quiz/exam engine package
    engine-swift/         SwiftPM quiz/exam engine package
    schemas/              Schema definitions
  docs/                   Requirements, architecture, privacy, and licensing docs
  .backlog/               Backlog.md tasks, milestones, and config
  tasks/                  Legacy task pointer and ID map
```

## Key docs

- [Product requirements](docs/requirements.md)
- [Architecture plan](docs/architecture.md)
- [Exam facts](docs/exam-facts.md)
- [Privacy plan](docs/privacy.md)
- [Content licensing and attribution plan](docs/content-licensing.md)
- [Release readiness](docs/release/readiness.md): dated owner decisions, open gates and milestones
- Work tracking: [Backlog.md](.backlog/) (`backlog board`; see [AGENTS.md](AGENTS.md)); the live GitHub Project mirror is maintained by the released [`djensenius/backlog-sync`](https://github.com/djensenius/backlog-sync) binary installed from `djensenius/tap/backlog-sync`

## Build rule

Use `xbuild` for all Apple builds and tests. Never call `xcodebuild` directly.

Owner decision 2026-12-14 (Backlog `decision-3`, TASK-109): completed, fully reconciled XCTest
accessibility-audit timeouts may be **DEFERRED TIMEOUT for engineering only**, never test passes.
Follow the exact [testing/merge evidence checklist](AGENTS.md#engineering-only-audit-timeout-disposition-owner-decision-2026-12-14);
actual findings, other failures and incomplete results block. Tests/plans stay required and
unchanged; no retry, new skip or release/accessibility-completion waiver is authorized.
See [current readiness](docs/release/readiness.md#engineering-policy-update--2026-12-14).

## Continuous integration

GitHub Actions CI for the `djensenius/canadian-ham` repository runs on Ubuntu for pushes to `main` and pull requests. For pull requests that change only `.backlog/` task-tracking files, the Node and content checks take a fast success path after change classification; otherwise that job installs the pinned pnpm workspace on Node 26, then runs workspace typechecks, package tests, engine fixture generation checks, design-token contrast and generation checks, content checkers, web build, URL audit, Apple SwiftUI text-source checks, and the Apple no-network grep checks. After successful change classification, the separate required "Swift package tests" job runs on every pull request and push to `main`, regardless of which files changed. It runs `swift test` for `packages/content-swift`, `engine-swift` (including the Swift half of `scripts/check-engine-parity.sh`), `morse-swift` and `calculator-swift` in the official Swift Linux container. The Apple-Foundation Markdown renderer tests in `content-swift` (`MarkdownLessonContentTests` and the heading-anchor tests) are Darwin-only and run locally. Apple suites via `xbuild` and `scripts/check-apple-localizations.sh` stay local-only because they require Xcode/Xcode simulator tooling.

## Commands

Install the workspace dependencies with the pinned pnpm version from `package.json`:

```sh
pnpm install
```

Common checks:

```sh
pnpm test
pnpm --filter @canadian-ham/engine-ts test
pnpm --filter @canadian-ham/engine-ts generate-fixtures:check
pnpm --filter @canadian-ham/design-tokens test
pnpm --filter @canadian-ham/design-tokens generate:check
pnpm import:check
pnpm check:links
pnpm typecheck
pnpm build:web
```

Web app during development:

```sh
pnpm --filter @canadian-ham/web dev
```
