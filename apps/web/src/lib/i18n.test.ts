import assert from "node:assert/strict";
import { describe, it } from "vitest";

import { enMessages, frMessages } from "./i18n";

describe("interface message catalogue", () => {
  it("keeps English and French message keys in parity", () => {
    assert.deepEqual(Object.keys(frMessages).sort(), Object.keys(enMessages).sort());
  });

  it("uses points and traits consistently in French Morse copy", () => {
    assert.equal(frMessages.morseDotPaddle, "Point");
    assert.equal(frMessages.morseDashPaddle, "Trait");
    assert.equal(frMessages.morseDotPaddleAria, "Palette de points. Maintenez pour répéter les points.");
    assert.equal(frMessages.morseDashPaddleAria, "Palette de traits. Maintenez pour répéter les traits.");
    assert.equal(frMessages.morseCourseMeet("A"), "Découvrez A. Écoutez, puis observez ses points et traits.");
    assert.equal(frMessages.morseDotDashWarning, "Entrez les caractères entendus, et non la notation en points et traits.");
    assert.equal(frMessages.morseStraightKeyButtonAria, "Clé droite. Maintenez pour envoyer la tonalité, puis relâchez pour classer le point ou le trait.");
    assert.equal(frMessages.morseSendingNoFeedback, "Envoyez un caractère pour voir le ratio point/trait et la constance du minutage.");
    assert.equal(frMessages.morseSendingFeedbackSummary("A", "3", "100"), "A : ratio point/trait 3, constance du minutage 100 %.");
    assert.equal(frMessages.morseSendingRatioUnavailable, "pas assez de points et de traits");
    assert.ok(frMessages.morseSendingIntro.includes("J/point et K/trait"));
    // The hyphen key is still a typographic trait d’union, not a Morse element.
    assert.equal(frMessages.morseSendingKeyboardHelp, "Clavier : placez d’abord le foyer dans la zone des clés, puis maintenez Espace pour la clé droite; maintenez J ou point pour la palette de points; maintenez K ou trait d’union pour la palette de traits.");
    for (const [key, message] of Object.entries(frMessages)) {
      if (key.startsWith("morse") && typeof message === "string") {
        assert.doesNotMatch(message, /\btirets?\b/i, key);
      }
    }
  });

  it("uses singular and plural forms for 0, 1 and many in both languages", () => {
    assert.equal(enMessages.subsectionCount(1), "1 subsection");
    assert.equal(enMessages.subsectionCount(0), "0 subsections");
    assert.equal(enMessages.subsectionCount(25), "25 subsections");
    assert.equal(frMessages.subsectionCount(0), "0 sous-section");
    assert.equal(frMessages.subsectionCount(1), "1 sous-section");
    assert.equal(frMessages.subsectionCount(9), "9 sous-sections");

    assert.equal(enMessages.moduleLessonsMarkedRead(0, 1), "0 of 1 lesson marked read.");
    assert.equal(enMessages.moduleLessonsMarkedRead(2, 5), "2 of 5 lessons marked read.");
    assert.equal(frMessages.moduleLessonsMarkedRead(0, 5), "0 leçon sur 5 marquée comme lue.");
    assert.equal(frMessages.moduleLessonsMarkedRead(1, 5), "1 leçon sur 5 marquée comme lue.");
    assert.equal(frMessages.moduleLessonsMarkedRead(2, 5), "2 leçons sur 5 marquées comme lues.");

    assert.equal(enMessages.unansweredScoredIncorrect(1), "1 unanswered question will be marked incorrect.");
    assert.equal(enMessages.unansweredScoredIncorrect(99), "99 unanswered questions will be marked incorrect.");
    assert.equal(frMessages.unansweredScoredIncorrect(1), "1 question sans réponse sera comptée comme incorrecte.");
    assert.equal(frMessages.unansweredScoredIncorrect(99), "99 questions sans réponse seront comptées comme incorrectes.");

    assert.equal(enMessages.morseCopyPracticeChecked("0"), "Copy checked: 0 errors.");
    assert.equal(enMessages.morseCopyPracticeChecked("1"), "Copy checked: 1 error.");
    assert.equal(frMessages.morseCopyPracticeChecked("0"), "Copie vérifiée\u00a0: 0 erreur.");
    assert.equal(frMessages.morseCopyPracticeChecked("3"), "Copie vérifiée\u00a0: 3 erreurs.");

    assert.equal(enMessages.morseExamReviewRemaining("1"), "Review time remaining: 1 second.");
    assert.equal(frMessages.morseExamReviewRemaining("1"), "Temps de révision restant\u00a0: 1 seconde.");
    assert.equal(frMessages.morseExamReviewRemaining("45"), "Temps de révision restant\u00a0: 45 secondes.");
    assert.equal(frMessages.elapsedSpeech(0, 1), "0 minute 1 seconde");
    assert.equal(frMessages.elapsedSpeech(2, 30), "2 minutes 30 secondes");

    assert.equal(enMessages.lessonQuizSummary(1), "1 question: official bank questions update your practice progress; concept checks do not.");
    assert.match(frMessages.lessonQuizSummary(5), /^5 questions\u00a0: /);

    assert.equal(enMessages.importValid(1, 0, 1, 2), "Import file is valid: 1 question record, 0 exam attempts, 1 lesson read record, and 2 lesson quiz attempts. Confirm to replace local data.");
    assert.equal(frMessages.importValid(1, 0, 2, 1), "Le fichier d’importation est valide\u00a0: 1 fiche de question, 0 tentative d’examen, 2 fiches de leçon lue et 1 tentative de questionnaire de leçon. Confirmez pour remplacer les données locales.");
  });

  it("uses no-break spaces before French colons and percent signs in interpolated copy", () => {
    assert.equal(frMessages.lessonQuizRound(1, 2, "Révision"), "Série 1 sur 2\u00a0: Révision");
    assert.equal(frMessages.lessonQuizRoundScore(1, 5, 2), "Résultat actuel\u00a0: 1 / 5. Réponses\u00a0: 2 / 5.");
    assert.equal(frMessages.lessonQuizHelpSummary(1), "Réponses avec aide\u00a0: 1.");
    assert.equal(frMessages.timerElapsedAria("1 minute"), "Temps écoulé\u00a0: 1 minute");
    assert.equal(frMessages.morseNumberDraftReverted("Volume de l’entraîneur", "0", "100"), "Volume de l’entraîneur\u00a0: valeur enregistrée rétablie. Entrez un nombre entier de 0 à 100.");
    for (const [key, message] of Object.entries(frMessages)) {
      if (typeof message === "string" && key !== "aboutLegalStatus" && key !== "aboutAttributionText" && key !== "aboutDisclaimerText" && key !== "footerISED" && key !== "footerIndependent") {
        assert.doesNotMatch(message, /[^\u00a0\s]%|[^\u00a0\s\d]:|\s(?<!\u00a0)[:%]/u, key); // Clock times such as 3:00 are allowed.
      }
    }
  });

  it("describes the Basic reference sheet as permitted, not supplied, in both languages", () => {
    for (const message of [enMessages.referenceSheetNote, enMessages.aboutReferenceSheetSource]) {
      assert.doesNotMatch(message, /you are given|provides/i);
      assert.match(message, /allow/);
    }
    assert.match(frMessages.referenceSheetNote, /vous permettent d’utiliser/);
    assert.doesNotMatch(frMessages.referenceSheetNote, /fournit/);
    assert.match(frMessages.aboutReferenceSheetSource, /peut être utilisée pendant l’examen/);
    assert.doesNotMatch(frMessages.aboutReferenceSheetSource, /^ISDE fournit/);
    // The licensing and distribution sentence is unchanged.
    assert.match(enMessages.aboutReferenceSheetSource, /Internal builds may include its English exam sheet; public builds use the original study sheet until permission covers the official sheet\.$/);
    assert.match(frMessages.aboutReferenceSheetSource, /Les versions internes peuvent inclure sa feuille en anglais; les versions publiques utilisent la feuille d’étude originale en attendant l’autorisation pour la feuille officielle\.$/);
  });

  it("explains the Morse copy exam fail mark grammatically in both languages", () => {
    assert.equal(enMessages.morseDiffFailMark("90"), "Exam rule: fail at 90% because more than 5 errors result in a score below the required 100%.");
    assert.equal(frMessages.morseDiffFailMark("90"), "Règle d’examen\u00a0: échec à 90\u00a0%, car plus de 5 erreurs donnent une note inférieure aux 100\u00a0% requis.");
  });

  it("does not promise an Advanced Honours estimate", () => {
    assert.match(enMessages.readinessNotEnoughCopy, /or earn Honours/);
    assert.match(frMessages.readinessNotEnoughCopy, /ou à la distinction/);
    for (const message of [enMessages.advancedReadinessNotEnoughCopy, enMessages.advancedReadinessPassCopy]) {
      assert.match(message, /There is no Advanced Honours result\./);
    }
    for (const message of [frMessages.advancedReadinessNotEnoughCopy, frMessages.advancedReadinessPassCopy]) {
      assert.match(message, /Il n’y a pas de résultat avec distinction pour la compétence supérieure\./);
    }
  });

  it("keeps the legal attribution and footer copy as the English fallback in French", () => {
    assert.equal(frMessages.aboutLegalStatus, enMessages.aboutLegalStatus);
    assert.equal(frMessages.aboutAttributionText, enMessages.aboutAttributionText);
    assert.equal(frMessages.aboutDisclaimerText, enMessages.aboutDisclaimerText);
    assert.equal(frMessages.footerISED, enMessages.footerISED);
    assert.match(enMessages.footerISED, /The project owner confirms that ISED permission was obtained; public distribution remains subject to final review and separate approval\.$/);
    for (const message of [enMessages.aboutLegalStatus, enMessages.footerISED, frMessages.aboutLegalStatus, frMessages.footerISED]) {
      assert.doesNotMatch(message, /permission is pending|private-development|not yet been granted|has been requested|not in effect/i);
    }
    assert.equal(frMessages.footerIndependent, enMessages.footerIndependent);
  });
});
