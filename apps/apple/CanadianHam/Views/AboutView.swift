import SwiftUI

private let aboutRBR4CitationURL = "https://ised-isde.canada.ca/site/spectrum-management-telecommunications/en/licences-and-certificates/regulations-reference-rbr/rbr-4-standards-operation-radio-stations-amateur-radio-service"

struct AboutView: View {
    let bank: QuestionBank

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: DesignTokens.Spacing.xl) {
                Text("About Canadian Ham")
                    .font(DesignTokens.FontScale.headline.weight(.bold))
                    .foregroundStyle(DesignTokens.Colors.ink)
                    .accessibilityAddTraits(.isHeader)

                paperSection("Bank") {
                    Text("Active bank: \(bank.manifest.bankId), effective \(bank.manifest.effectiveDate).")
                    Text("Questions: \(bank.questions.count); categories: \(bank.categories.count); subsections: \(bank.subsections.count).") // l10n: localized
                }

                paperSection("Sources") {
                    Text(bank.courseBankID == .advanced ? "ISED Amateur Radio Operator Certificate Advanced Qualification question bank, effective \(bank.manifest.effectiveDate)." : "ISED Amateur Radio Operator Certificate Basic Qualification question bank, effective \(bank.manifest.effectiveDate).") // l10n: localized
                    Text("Question bank source URL: \(verbatimText(bank.manifest.source.url))")
                        .font(DesignTokens.FontScale.caption)
                        .textSelection(.enabled)
                    Text("RBR-4, Standards for the Operation of Radio Stations in the Amateur Radio Service: \(verbatimText(aboutRBR4CitationURL))")
                        .font(DesignTokens.FontScale.caption)
                        .textSelection(.enabled)
                    Text(bank.courseBankID == .advanced ? "There is no ISED-approved reference sheet for the Advanced exam. Do not treat the Basic reference sheet as allowed material for the Advanced exam." : "RIC-1 section 7.2 allows ISED's approved Basic reference sheet of formulas and block diagrams to be used during the Basic exam. Internal builds may include its English exam sheet; public builds use the original study sheet until permission covers the official sheet.") // l10n: localized
                }

                paperSection("Attribution") {
                    // TODO(task-1.1): Replace this draft attribution with the exact wording from the recorded ISED permission before public release. Permission remains pending: requested 2026-10-02; granted pending.
                    Text("Draft attribution, not in effect: ISED written permission has been requested and has not yet been granted. Replace this draft with the wording from the recorded permission (task-1.1) before public release.")
                        .accessibilityLabel(Text(english("Draft attribution, not in effect: ISED written permission has been requested and has not yet been granted. Replace this draft with the wording from the recorded permission (task-1.1) before public release."))) // l10n: content(en)
                    Text("Contains information reproduced from Innovation, Science and Economic Development Canada (ISED) Amateur Radio Operator Certificate Basic Qualification question bank, used with permission. Source materials are available from ISED's Amateur Radio Operator Certificate Services downloads page.")
                        .accessibilityLabel(Text(english("Contains information reproduced from Innovation, Science and Economic Development Canada (ISED) Amateur Radio Operator Certificate Basic Qualification question bank, used with permission. Source materials are available from ISED's Amateur Radio Operator Certificate Services downloads page."))) // l10n: content(en)
                }

                paperSection("Disclaimer") {
                    Text("canadian-ham is an independent study tool. It is not affiliated with, sponsored by, or endorsed by the Government of Canada, Innovation, Science and Economic Development Canada (ISED), Radio Amateurs of Canada (RAC), or any accredited examiner.")
                        .accessibilityLabel(Text(english("canadian-ham is an independent study tool. It is not affiliated with, sponsored by, or endorsed by the Government of Canada, Innovation, Science and Economic Development Canada (ISED), Radio Amateurs of Canada (RAC), or any accredited examiner."))) // l10n: content(en)
                }

                paperSection("Privacy") {
#if ICLOUD_SYNC
                    Text(ICloudSyncCopy.aboutPrivacySummary) // l10n: localized
#else
                    Text("Canadian Ham works fully offline with bundled content, has no accounts, analytics, telemetry, ads, networking code, iCloud sync, push notifications, remote config, or third-party SDKs, and stores progress only on this device unless you export it.")
#endif
                }
            }
            .padding(DesignTokens.Spacing.xl)
            .frame(maxWidth: 860, alignment: .leading)
            .frame(maxWidth: .infinity, alignment: .center)
        }
        .background(DesignTokens.Colors.paper)
        .navigationTitle("About")
    }

    private func paperSection<Content: View>(_ title: LocalizedStringKey, @ViewBuilder content: () -> Content) -> some View {
        VStack(alignment: .leading, spacing: DesignTokens.Spacing.md) {
            Text(title) // l10n: localized
                .font(DesignTokens.FontScale.title.weight(.bold))
                .foregroundStyle(DesignTokens.Colors.ink)
                .accessibilityAddTraits(.isHeader)
            VStack(alignment: .leading, spacing: DesignTokens.Spacing.sm) {
                content()
            }
            .font(DesignTokens.FontScale.body)
            .foregroundStyle(DesignTokens.Colors.ink)
        }
        .padding(DesignTokens.Spacing.lg)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(DesignTokens.Colors.paperElevated, in: RoundedRectangle(cornerRadius: DesignTokens.Radius.md, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: DesignTokens.Radius.md, style: .continuous)
                .strokeBorder(DesignTokens.Colors.border, lineWidth: 1)
        )
    }
}

private func verbatimText(_ string: String) -> Text {
    Text(verbatim: string) // l10n: verbatim
}

private func english(_ string: String) -> AttributedString {
    var attributed = AttributedString(string)
    attributed.languageIdentifier = BankLanguage.english.accessibilityLanguageCode
    return attributed
}
