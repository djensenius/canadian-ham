@testable import CanadianHam
import CanadianHamContent
import XCTest

final class LocalizationCatalogTests: XCTestCase {
    func testReviewHeadingMarksEnglishFallbackTitleInsideFrenchText() throws {
        let title = LocalizedNullableText(en: "Units, conductors, and current", fr: nil)
        let heading = lessonQuizReviewHeading(title: title, language: .french, bundle: try frenchLocalizationBundle())
        XCTAssertEqual(String(heading.characters), "Question de révision de Units, conductors, and current")
        let englishRuns = heading.runs.filter { $0.languageIdentifier == "en" }
        XCTAssertEqual(englishRuns.map { String(heading[$0.range].characters) }.joined(), title.en)
        let prefixRuns = heading.runs.filter { $0.languageIdentifier != "en" }
        XCTAssertEqual(prefixRuns.map { String(heading[$0.range].characters) }.joined(), "Question de révision de ", "The French prefix must not be marked as English")
    }

    func testTryItDisclosureLabelsStatesAndAnnouncementsLocalizeToFrench() throws {
        let frenchBundle = try frenchLocalizationBundle()
        let locale = Locale(identifier: "fr")
        for (key, expected) in [
            ("Show answer %lld", "Afficher la réponse 2"),
            ("Hide answer %lld", "Masquer la réponse 2"),
            ("Answer %lld", "Réponse 2"),
            ("Answer %lld shown.", "Réponse 2 affichée."),
            ("Answer %lld hidden.", "Réponse 2 masquée.")
        ] {
            let format = frenchBundle.localizedString(forKey: key, value: nil, table: nil)
            XCTAssertEqual(String(format: format, locale: locale, Int64(2)), expected)
        }
        XCTAssertEqual(frenchBundle.localizedString(forKey: "Expanded", value: nil, table: nil), "Développé")
        XCTAssertEqual(frenchBundle.localizedString(forKey: "Collapsed", value: nil, table: nil), "Réduit")
    }

    func testConceptCheckFeedbackFocusRequestOnlyAfterChoosingNotPreviousOrNext() {
        var request = ConceptCheckFeedbackFocusRequest()
        XCTAssertFalse(request.consume(for: "answered-A"), "Restoring an answered check must not move focus")

        request.pendingCheckID = "answered-A"
        XCTAssertTrue(request.consume(for: "answered-A"), "Choosing an answer requests focus once")
        XCTAssertFalse(request.consume(for: "answered-B"), "Next to an answered check must not move focus")
        XCTAssertFalse(request.consume(for: "answered-A"), "Previous to an answered check must not move focus")

        request.pendingCheckID = "answered-A"
        XCTAssertFalse(request.consume(for: "answered-B"), "A pending request cannot focus a different check")
        XCTAssertFalse(request.consume(for: "answered-A"), "A mismatched request must be discarded")
    }

    @MainActor
    func testConceptCheckAnswerStatusMapsShuffledSourceChoices() throws {
        let quiz = try conceptFeedbackQuiz()
        let check = try XCTUnwrap(quiz.conceptChecks.first)
        let permutation = [2, 0, 3, 1]
        let item = LessonQuizRuntimeItem.concept(id: check.id, conceptCheck: check, choicePermutation: permutation)
        let expected = ["Incorrect. English fallback.", "Correct. English correct.", "Incorrect.", "Incorrect. English incorrect."]
        for (displayIndex, sourceIndex) in permutation.enumerated() {
            let state = LessonQuizSessionState()
            state.items = [item]
            state.select(sourceIndex, for: item)
            let status = try XCTUnwrap(conceptCheckAnswerStatus(check: check, selectedSourceIndex: state.selectedByItemId[item.id], language: .english))
            XCTAssertEqual(String(status.characters), expected[displayIndex])
        }
    }

    func testConceptCheckAnswerStatusFrenchAndFallbackLanguageMetadata() throws {
        let check = try XCTUnwrap(conceptFeedbackQuiz().conceptChecks.first)
        for (sourceIndex, expectedText, expectedLanguage) in [
            (0, "Rétroaction correcte.", "fr-CA"),
            (1, "Rétroaction incorrecte.", "fr-CA"),
            (2, "English fallback.", "en-CA")
        ] {
            let status = try XCTUnwrap(conceptCheckAnswerStatus(check: check, selectedSourceIndex: sourceIndex, language: .french))
            let feedbackRuns = status.runs.filter { $0.languageIdentifier != nil }
            XCTAssertEqual(feedbackRuns.map { String(status[$0.range].characters) }.joined(), expectedText)
            XCTAssertEqual(Set(feedbackRuns.compactMap(\.languageIdentifier)), [expectedLanguage])
        }
        let english = try XCTUnwrap(conceptCheckAnswerStatus(check: check, selectedSourceIndex: 0, language: .english))
        XCTAssertEqual(english.runs.compactMap(\.languageIdentifier), ["en-CA"])
        XCTAssertEqual(String(english.characters), "Correct. English correct.")
    }

    func testConceptCheckAnswerStatusLegacyChoiceAndNoDisclosureBeforeSelection() throws {
        let check = try XCTUnwrap(conceptFeedbackQuiz().conceptChecks.first)
        XCTAssertNil(check.choices[3].feedback, "Legacy choices decode without feedback")
        let legacy = try XCTUnwrap(conceptCheckAnswerStatus(check: check, selectedSourceIndex: 3, language: .french))
        XCTAssertEqual(String(legacy.characters), String(localized: "Incorrect."))
        XCTAssertTrue(legacy.runs.allSatisfy { $0.languageIdentifier == nil })
        XCTAssertNil(conceptCheckAnswerStatus(check: check, selectedSourceIndex: nil, language: .english))
        XCTAssertNil(conceptCheckAnswerStatus(check: check, selectedSourceIndex: -1, language: .english))
        XCTAssertNil(conceptCheckAnswerStatus(check: check, selectedSourceIndex: 4, language: .english))
    }

    private func conceptFeedbackQuiz() throws -> LessonQuiz {
        try JSONDecoder().decode(LessonQuiz.self, from: Data(#"""
        {
          "id": "feedback-quiz", "lessonId": "feedback-lesson", "officialQuestionIds": [],
          "conceptChecks": [{
            "id": "feedback-check", "prompt": {"en": "Choose.", "fr": null},
            "choices": [
              {"text": {"en": "Correct", "fr": null}, "isCorrect": true,
               "feedback": {"en": "English correct.", "fr": "Rétroaction correcte."}},
              {"text": {"en": "Incorrect", "fr": null}, "isCorrect": false,
               "feedback": {"en": "English incorrect.", "fr": "Rétroaction incorrecte."}},
              {"text": {"en": "Fallback", "fr": null}, "isCorrect": false,
               "feedback": {"en": "English fallback.", "fr": null}},
              {"text": {"en": "Legacy", "fr": null}, "isCorrect": false}
            ],
            "explanation": {"en": "General explanation.", "fr": null}
          }]
        }
        """#.utf8))
    }

    func testEveryCatalogKeyHasFrenchTranslations() throws {
        let catalogURL = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent()
            .deletingLastPathComponent()
            .appendingPathComponent("CanadianHam/Resources/Localizable.xcstrings")

        let data = try Data(contentsOf: catalogURL)
        let catalogObject = try XCTUnwrap(JSONSerialization.jsonObject(with: data) as? [String: Any])
        XCTAssertEqual(catalogObject["sourceLanguage"] as? String, "en")
        let strings = try XCTUnwrap(catalogObject["strings"] as? [String: Any])
        XCTAssertFalse(strings.isEmpty, "Localizable.xcstrings should contain UI keys.")

        var missing: [String] = []
        for (key, rawEntry) in strings {
            let entry = try XCTUnwrap(rawEntry as? [String: Any], "Catalog entry for \(key) should be an object.")
            XCTAssertNotEqual(entry["extractionState"] as? String, "stale", "Catalog key should not be stale: \(key)")
            guard entry["shouldTranslate"] as? Bool != false else { continue }
            let localizations = entry["localizations"] as? [String: Any]
            for locale in ["fr", "fr-CA"] {
                if !Self.hasTranslatedValue(localizations?[locale]) {
                    missing.append("\(key) [\(locale)]")
                }
            }
        }

        XCTAssertTrue(missing.isEmpty, "Missing French localizations: \(missing.sorted().joined(separator: ", "))")
    }

    func testFrenchRuntimeBundleLocalizesCompilerKeysAndPluralCatalogEntries() throws {
        let frenchBundle = try frenchLocalizationBundle()
        let locale = Locale(identifier: "fr")

        let questionFormat = frenchBundle.localizedString(forKey: "Question %lld of %lld", value: nil, table: nil)
        XCTAssertEqual(String(format: questionFormat, locale: locale, Int64(1), Int64(3)), "Question 1 sur 3")

        XCTAssertEqual(localizedQuestionCount(0, bundle: frenchBundle, locale: locale), "0 question")
        XCTAssertEqual(localizedQuestionCount(1, bundle: frenchBundle, locale: locale), "1 question")
        XCTAssertEqual(localizedQuestionCount(2, bundle: frenchBundle, locale: locale), "2 questions")

        let unansweredFormat = frenchBundle.localizedString(forKey: "%lld unanswered questions count as incorrect.", value: nil, table: nil)
        XCTAssertEqual(String(format: unansweredFormat, locale: locale, Int64(0)), "0 question sans réponse comptera comme incorrecte.")
        XCTAssertEqual(localizedUnansweredQuestionCount(0, bundle: frenchBundle, locale: locale), "0 question sans réponse comptera comme incorrecte.")
        XCTAssertEqual(localizedUnansweredQuestionCount(1, bundle: frenchBundle, locale: locale), "1 question sans réponse comptera comme incorrecte.")
        XCTAssertEqual(localizedUnansweredQuestionCount(2, bundle: frenchBundle, locale: locale), "2 questions sans réponse compteront comme incorrectes.")

        let sendingPassFormat = frenchBundle.localizedString(forKey: "PASS, 100%%, with %lld errors.", value: nil, table: nil)
        XCTAssertEqual(String(format: sendingPassFormat, locale: locale, Int64(1)), "RÉUSSITE, 100\u{00A0}%, avec 1 erreur.")
        XCTAssertEqual(String(format: sendingPassFormat, locale: locale, Int64(2)), "RÉUSSITE, 100\u{00A0}%, avec 2 erreurs.")

        let sendingDiffFormat = frenchBundle.localizedString(forKey: "%lld total errors: %lld wrong, %lld missing, %lld inserted.", value: nil, table: nil)
        XCTAssertEqual(
            String(format: sendingDiffFormat, locale: locale, Int64(2), Int64(1), Int64(0), Int64(1)),
            "Total des erreurs\u{00A0}: 2; caractères erronés\u{00A0}: 1; caractères manquants\u{00A0}: 0; caractères ajoutés\u{00A0}: 1."
        )

        let mockExamSubmittedFormat = frenchBundle.localizedString(forKey: "Mock exam submitted. %@, %lld of %lld.", value: nil, table: nil)
        let passStatus = frenchBundle.localizedString(forKey: "Pass", value: nil, table: nil)
        XCTAssertEqual(
            String(format: mockExamSubmittedFormat, locale: locale, passStatus, Int64(82), Int64(100)),
            "Examen simulé soumis. Réussite, 82 sur 100."
        )
        XCTAssertEqual(frenchBundle.localizedString(forKey: "Incorrect.", value: nil, table: nil), "Mauvaise réponse.")
        XCTAssertEqual(frenchBundle.localizedString(forKey: "Next unanswered", value: nil, table: nil), "Question sans réponse suivante")
        XCTAssertEqual(frenchBundle.localizedString(forKey: "Next flagged", value: nil, table: nil), "Question marquée suivante")

        XCTAssertEqual(
            String(localized: "Immediate feedback", bundle: frenchBundle, locale: locale),
            "Rétroaction immédiate"
        )

        let missingResourceFormat = frenchBundle.localizedString(forKey: "Missing bundled resource: %@.json", value: nil, table: nil)
        XCTAssertEqual(
            String(format: missingResourceFormat, locale: locale, "manifest"),
            "Ressource intégrée manquante : manifest.json"
        )
        XCTAssertEqual(localizedAnsweredOutOfTotal(answered: 3, total: 100), "Answered 3 of 100")
    }

    func testClarifiedPluralAndReferenceSheetCopyInEnglishAndFrench() throws {
        func formatted(_ key: String, _ count: Int, bundle: Bundle, locale: Locale) -> String {
            String(format: String(localized: String.LocalizationValue(key), bundle: bundle, locale: locale), locale: locale, Int64(count))
        }
        let copyChecked = "Copy checked: %lld errors."
        let reviewTime = "Review time remaining: %lld seconds."
        let quizSummary = "%lld questions: official bank questions update practice progress; concept checks do not."
        let english = Locale(identifier: "en_CA")
        XCTAssertEqual(formatted(copyChecked, 1, bundle: .main, locale: english), "Copy checked: 1 error.")
        XCTAssertEqual(formatted(copyChecked, 2, bundle: .main, locale: english), "Copy checked: 2 errors.")
        XCTAssertEqual(formatted(reviewTime, 1, bundle: .main, locale: english), "Review time remaining: 1 second.")
        XCTAssertEqual(formatted(reviewTime, 0, bundle: .main, locale: english), "Review time remaining: 0 seconds.")
        XCTAssertEqual(
            formatted(quizSummary, 1, bundle: .main, locale: english),
            "1 question: official bank questions update your practice progress; concept checks do not."
        )

        for localeIdentifier in ["fr", "fr-CA"] {
            let bundle = try localizationBundle(for: localeIdentifier)
            let locale = Locale(identifier: localeIdentifier)
            XCTAssertEqual(formatted(copyChecked, 0, bundle: bundle, locale: locale), "Copie vérifiée\u{00A0}: 0 erreur.")
            XCTAssertEqual(formatted(copyChecked, 1, bundle: bundle, locale: locale), "Copie vérifiée\u{00A0}: 1 erreur.")
            XCTAssertEqual(formatted(copyChecked, 2, bundle: bundle, locale: locale), "Copie vérifiée\u{00A0}: 2 erreurs.")
            XCTAssertEqual(formatted(reviewTime, 1, bundle: bundle, locale: locale), "Temps de révision restant\u{00A0}: 1 seconde.")
            XCTAssertEqual(formatted(reviewTime, 2, bundle: bundle, locale: locale), "Temps de révision restant\u{00A0}: 2 secondes.")
            XCTAssertEqual(
                formatted(quizSummary, 1, bundle: bundle, locale: locale),
                "1 question\u{00A0}: les questions officielles de la banque mettent à jour votre progression des exercices; les vérifications des notions ne le font pas."
            )
            XCTAssertEqual(
                bundle.localizedString(
                    forKey: "ISED rules allow you to use its approved reference sheet of formulas and block diagrams during the Basic exam. The lessons teach everything on it.",
                    value: nil,
                    table: nil
                ),
                "Les règles d’ISDE vous permettent d’utiliser sa feuille de référence approuvée, avec les formules et les schémas fonctionnels, pendant l’examen de compétence de base. Les leçons expliquent tout ce qu’elle contient.",
                localeIdentifier
            )
            XCTAssertEqual(
                formatted("Start due review. %lld questions due for review from your saved progress", 1, bundle: bundle, locale: locale),
                "Commencer les questions à réviser. 1 question à réviser selon votre progression enregistrée"
            )
            XCTAssertEqual(
                bundle.localizedString(
                    forKey: "You can reset saved progress and app preferences to clear damaged progress files. Morse settings and bundled questions are not deleted.",
                    value: nil,
                    table: nil
                ),
                "Vous pouvez réinitialiser la progression enregistrée et les préférences de l’application pour supprimer les fichiers de progression endommagés. Les réglages Morse et les questions intégrées ne sont pas supprimés.",
                localeIdentifier
            )
            XCTAssertEqual(
                bundle.localizedString(
                    forKey: "Due review uses saved progress from practice, mock exams, and lesson quizzes. In Review later mode, answers are saved on this device when you submit for review.",
                    value: nil,
                    table: nil
                ),
                "Les questions à réviser sont tirées de la progression enregistrée dans les exercices, les examens simulés et les questionnaires de leçon. En mode Réviser plus tard, les réponses sont enregistrées sur cet appareil lorsque vous soumettez pour révision.",
                localeIdentifier
            )
            XCTAssertEqual(
                bundle.localizedString(
                    forKey: "Due review uses saved progress from practice, mock exams, and lesson quizzes. In Immediate feedback mode, each answer is saved on this device right away.",
                    value: nil,
                    table: nil
                ),
                "Les questions à réviser sont tirées de la progression enregistrée dans les exercices, les examens simulés et les questionnaires de leçon. En mode Rétroaction immédiate, chaque réponse est enregistrée sur cet appareil tout de suite.",
                localeIdentifier
            )
        }
        XCTAssertEqual(
            formatted("%lld questions due for review from your saved progress", 1, bundle: .main, locale: english),
            "1 question due for review from your saved progress"
        )
    }

    func testFrenchMorseCopyUsesPointsAndTraitsInBothLocales() throws {
        let translations = [
            ("Dot", "Point"),
            ("Dash", "Trait"),
            ("Send dot", "Envoyer un point"),
            ("Send dash", "Envoyer un trait"),
            ("Dot paddle. Hold for repeated dots.", "Palette de points. Maintenez pour répéter les points."),
            ("Dash paddle. Hold for repeated dashes.", "Palette de traits. Maintenez pour répéter les traits."),
            ("Enter the characters you heard, not dot and dash notation.", "Entrez les caractères entendus, et non la notation en points et traits."),
            ("Meet %@. Listen, then notice its dits and dahs.", "Découvrez %@. Écoutez, puis observez ses points et traits."),
            ("not enough dots and dashes", "pas assez de points et de traits"),
            ("Send a character to see dot/dash ratio and timing consistency.", "Envoyez un caractère pour voir le ratio point/trait et la constance du minutage."),
            ("%@, dot/dash ratio %@, timing consistency %lld%%.", "%@, ratio point/trait %@, constance du minutage %lld\u{00A0}%%."),
            ("Straight key. Hold to send tone, release to classify dot or dash.", "Clé droite. Maintenez pour envoyer la tonalité, puis relâchez pour classer le point ou le trait."),
            ("Practise tap timing with a straight key or iambic-style paddles. With a hardware keyboard, focus this screen first, then hold Space for the straight key; use J for dots and K for dashes. Otherwise, use the large touch targets. Aim for steady dot/dash ratio and timing consistency.", "Exercez le rythme d’envoi avec une clé droite ou des palettes de type iambique. Avec un clavier physique, sélectionnez d’abord cet écran, puis maintenez la barre d’espacement pour la clé droite; utilisez J pour les points et K pour les traits. Sinon, utilisez les grandes cibles tactiles. Visez un ratio point/trait et un minutage constants."),
            ("Light dot, rising dash", "Point léger, trait ascendant"),
            ("Light dot, firm dash", "Point léger, trait ferme"),
            ("Stronger dot, firm dash", "Point plus fort, trait ferme")
        ]
        for localeIdentifier in ["fr", "fr-CA"] {
            let bundle = try localizationBundle(for: localeIdentifier)
            for (key, expected) in translations {
                XCTAssertEqual(bundle.localizedString(forKey: key, value: nil, table: nil), expected, "\(localeIdentifier): \(key)")
            }
        }
    }

    func testQuestionBankLoadErrorDescriptionUsesFrenchLocale() throws {
        let error = QuestionBankLoadError.missingResource("manifest")
        XCTAssertEqual(error.errorDescription, error.localizedMessage(bundle: .main))

        for localeIdentifier in ["fr", "fr-CA"] {
            let bundle = try localizationBundle(for: localeIdentifier)
            XCTAssertEqual(
                error.localizedMessage(bundle: bundle),
                "Ressource intégrée manquante : manifest.json",
                "QuestionBankLoadError should use the French runtime localization for \(localeIdentifier)."
            )
        }
    }

    func testLanguagePreferenceResolvesSystemAndOverrides() {
        XCTAssertEqual(ApplePreferences.LanguagePreference.system.resolvedLanguage(preferredLanguages: ["fr-CA", "en-CA"]), .french)
        XCTAssertEqual(ApplePreferences.LanguagePreference.system.resolvedLanguage(preferredLanguages: ["en-CA", "fr-CA"]), .english)
        XCTAssertEqual(ApplePreferences.LanguagePreference.system.resolvedLanguage(preferredLanguages: ["de-DE", "fr-CA"]), .french)
        XCTAssertEqual(ApplePreferences.LanguagePreference.system.resolvedLanguage(preferredLanguages: ["de-DE"]), .english)
        XCTAssertEqual(ApplePreferences.LanguagePreference.english.resolvedLanguage(preferredLanguages: ["fr-CA"]), .english)
        XCTAssertEqual(ApplePreferences.LanguagePreference.french.resolvedLanguage(preferredLanguages: ["en-CA"]), .french)
    }

    func testLocalizedNullableTextAndLanguageFallsBackToEnglish() {
        let englishOnly = LocalizedNullableText(en: "English fallback", fr: nil)
        let englishFallback = englishOnly.textAndLanguage(for: .french)
        XCTAssertEqual(englishFallback.text, "English fallback")
        XCTAssertEqual(englishFallback.language, .english)

        let localized = LocalizedNullableText(en: "English", fr: "Français")
        let french = localized.textAndLanguage(for: .french)
        XCTAssertEqual(french.text, "Français")
        XCTAssertEqual(french.language, .french)
    }

    private static func hasTranslatedValue(_ rawLocalization: Any?) -> Bool {
        guard let localization = rawLocalization as? [String: Any] else { return false }
        if let stringUnit = localization["stringUnit"] as? [String: Any],
           let value = stringUnit["value"] as? String,
           !value.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            return true
        }
        if let variations = localization["variations"] as? [String: Any] {
            return allVariationLeavesHaveTranslatedValues(variations)
        }
        return false
    }

    private static func allVariationLeavesHaveTranslatedValues(_ node: Any) -> Bool {
        if let stringUnit = (node as? [String: Any])?["stringUnit"] as? [String: Any] {
            let value = stringUnit["value"] as? String
            return value?.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty == false
        }
        if let dictionary = node as? [String: Any] {
            return !dictionary.isEmpty && dictionary.values.allSatisfy(allVariationLeavesHaveTranslatedValues)
        }
        return true
    }

    private func localizationBundle(for localeIdentifier: String) throws -> Bundle {
        let bundleCandidates = try localizedResourceBundleCandidates()
        for bundleURL in bundleCandidates {
            let lprojCandidates = [
                bundleURL.appendingPathComponent("\(localeIdentifier).lproj", isDirectory: true),
                bundleURL.appendingPathComponent("Contents/Resources/\(localeIdentifier).lproj", isDirectory: true)
            ]
            for lprojURL in lprojCandidates {
                let stringsURL = lprojURL.appendingPathComponent("Localizable.strings")
                let stringsdictURL = lprojURL.appendingPathComponent("Localizable.stringsdict")
                if FileManager.default.fileExists(atPath: stringsURL.path) || FileManager.default.fileExists(atPath: stringsdictURL.path),
                   let bundle = Bundle(url: lprojURL) {
                    return bundle
                }
            }
        }

        XCTFail("Could not find \(localeIdentifier).lproj with compiled Localizable resources. Candidates: \(bundleCandidates.map(\.path).joined(separator: ", "))")
        throw CocoaError(.fileNoSuchFile)
    }

    private func frenchLocalizationBundle() throws -> Bundle {
        try localizationBundle(for: "fr")
    }

    private func localizedResourceBundleCandidates() throws -> [URL] {
        var bundleCandidates = [Bundle.main.bundleURL, Bundle(for: type(of: self)).bundleURL]
        for parent in bundleCandidates.map({ $0.deletingLastPathComponent() }) {
            if let appBundles = try? FileManager.default.contentsOfDirectory(
                at: parent,
                includingPropertiesForKeys: nil
            ).filter({ $0.pathExtension == "app" }) {
                bundleCandidates.append(contentsOf: appBundles)
            }
        }

        return bundleCandidates
    }
}
