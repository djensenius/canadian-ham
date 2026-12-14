import assert from "node:assert/strict";
import { describe, it } from "vitest";

import { lessonHeadingAnchors } from "../components/MarkdownContent";
import { legacyLessonSectionAnchors, lessonsById, resolveLessonSectionAnchor } from "./lessons";

describe("legacy lesson section anchors", () => {
  it("map only retired anchors to current headings in the same lesson", () => {
    for (const [lessonId, aliases] of Object.entries(legacyLessonSectionAnchors)) {
      const lesson = lessonsById.get(lessonId);
      assert.ok(lesson, lessonId);
      const anchors = new Set(lessonHeadingAnchors(lesson.body, lesson.title.en));
      for (const [legacy, current] of Object.entries(aliases)) {
        assert.equal(anchors.has(legacy), false, `${lessonId}#${legacy} is still a live heading`);
        assert.ok(anchors.has(current), `${lessonId}#${current} must be a current heading`);
      }
    }
  });

  it("resolves a retired anchor and leaves current or unknown anchors unchanged", () => {
    assert.equal(resolveLessonSectionAnchor("L-001-04", "reference-facts-automatic-signals-still-need-clean-control"), "reference-facts-repeaters-and-signal-quality");
    assert.equal(resolveLessonSectionAnchor("L-001-04", "reference-facts-repeaters-and-signal-quality"), "reference-facts-repeaters-and-signal-quality");
    assert.equal(resolveLessonSectionAnchor("L-001-03", "reference-facts-automatic-signals-still-need-clean-control"), "reference-facts-automatic-signals-still-need-clean-control");
    assert.equal(resolveLessonSectionAnchor("L-001-04", undefined), undefined);
  });
});
