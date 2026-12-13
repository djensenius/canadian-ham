import SwiftUI
import UIKit

/// Observable diagnostics. Each value is shown as its own non-focusable Text so the UI test can
/// read it without touching the responder under study.
@MainActor
final class ProbeDiagnostics: ObservableObject {
    @Published var sheetPresented = false
    @Published var windowAttached = false
    @Published var applicationState = "unknown"
    @Published var focusRequested = false
    @Published var focusResult = "pending"
    @Published var focusReported = "pending"
    @Published var focusReportedAfterSettle = "pending"
    @Published var settled = false
    @Published var pressCount = 0
    @Published var lastKeyCode = "none"
    @Published var lastCharacters = "none"
    @Published var value = ""

    func recordPress(keyCode: String, characters: String) {
        pressCount += 1
        lastKeyCode = keyCode
        lastCharacters = characters
        if characters.count == 1 { value = characters }
    }
}

struct DiagnosticsList: View {
    @ObservedObject var diagnostics: ProbeDiagnostics

    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            line("diag-sheet", "sheetPresented=\(diagnostics.sheetPresented)")
            line("diag-window", "windowAttached=\(diagnostics.windowAttached)")
            line("diag-app-state", "applicationState=\(diagnostics.applicationState)")
            line("diag-focus-requested", "focusRequested=\(diagnostics.focusRequested)")
            line("diag-focus-result", "focusResult=\(diagnostics.focusResult)")
            line("diag-focus-reported", "focusReported=\(diagnostics.focusReported)")
            line("diag-focus-settled", "focusReportedAfterSettle=\(diagnostics.focusReportedAfterSettle)")
            line("diag-settled", "settled=\(diagnostics.settled)")
            line("diag-press-count", "pressCount=\(diagnostics.pressCount)")
            line("diag-key-code", "lastKeyCode=\(diagnostics.lastKeyCode)")
            line("diag-characters", "lastCharacters=\(diagnostics.lastCharacters)")
            line("diag-value", "value=\(diagnostics.value)")
            line("diag-device", "model=\(ProcessInfo.processInfo.environment["SIMULATOR_MODEL_IDENTIFIER"] ?? "?")")
        }
        .font(.caption2)
    }

    private func line(_ identifier: String, _ text: String) -> some View {
        Text(text).accessibilityIdentifier(identifier)
    }
}

/// Reports window attachment only; it never becomes first responder.
struct WindowAttachmentReporter: UIViewRepresentable {
    let onChange: (Bool) -> Void

    func makeUIView(context: Context) -> ReporterView {
        let view = ReporterView()
        view.onChange = onChange
        view.isUserInteractionEnabled = false
        return view
    }

    func updateUIView(_ uiView: ReporterView, context: Context) {
        uiView.onChange = onChange
    }

    final class ReporterView: UIView {
        var onChange: (Bool) -> Void = { _ in }

        override func didMoveToWindow() {
            super.didMoveToWindow()
            let attached = window != nil
            let callback = onChange
            DispatchQueue.main.async { callback(attached) }
        }
    }
}
