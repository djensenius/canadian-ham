import SwiftUI
import UIKit

/// Same general mechanism as the shipped calculator's UIKit responder: an active flag, a
/// `didMoveToWindow` hook, an asynchronous `becomeFirstResponder`, and `pressesBegan`.
struct UIKitKeyProbeView: View {
    @StateObject private var diagnostics = ProbeDiagnostics()
    @State private var isActive = false

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("UIKit key probe").font(.headline)
            Text("(no tap target; the responder is a background view)")
                .font(.caption)
            DiagnosticsList(diagnostics: diagnostics)
            Spacer()
        }
        .padding()
        .background(UIKitKeyResponder(isActive: isActive, diagnostics: diagnostics))
        .background(WindowAttachmentReporter { diagnostics.windowAttached = $0 })
        .onAppear {
            diagnostics.sheetPresented = true
            diagnostics.applicationState = UIApplication.shared.applicationState == .active ? "active" : "notActive"
            Task { @MainActor in
                try? await Task.sleep(for: .milliseconds(300))
                diagnostics.applicationState = UIApplication.shared.applicationState == .active ? "active" : "notActive"
                isActive = true
            }
        }
    }
}

struct UIKitKeyResponder: UIViewRepresentable {
    let isActive: Bool
    let diagnostics: ProbeDiagnostics

    func makeUIView(context: Context) -> KeyInputView {
        let view = KeyInputView()
        view.diagnostics = diagnostics
        view.update(isActive: isActive)
        return view
    }

    func updateUIView(_ uiView: KeyInputView, context: Context) {
        uiView.diagnostics = diagnostics
        uiView.update(isActive: isActive)
    }

    final class KeyInputView: UIView {
        weak var diagnostics: ProbeDiagnostics?
        private var isActive = false
        private var requestedFocus = false

        override var canBecomeFirstResponder: Bool { true }

        func update(isActive: Bool) {
            let becameActive = !self.isActive && isActive
            self.isActive = isActive
            if becameActive { syncFirstResponder() }
        }

        override func didMoveToWindow() {
            super.didMoveToWindow()
            syncFirstResponder()
        }

        override func pressesBegan(_ presses: Set<UIPress>, with event: UIPressesEvent?) {
            for press in presses {
                let keyCode = press.key.map { "\($0.keyCode.rawValue)" } ?? "nil"
                let characters = press.key?.charactersIgnoringModifiers ?? "nil"
                let diagnostics = diagnostics
                MainActor.assumeIsolated {
                    diagnostics?.recordPress(keyCode: keyCode, characters: characters)
                }
            }
            super.pressesBegan(presses, with: event)
        }

        private func syncFirstResponder() {
            guard window != nil, isActive, !requestedFocus else { return }
            requestedFocus = true
            DispatchQueue.main.async { [weak self] in
                guard let self, self.isActive, self.window != nil, !self.isFirstResponder else { return }
                let diagnostics = self.diagnostics
                MainActor.assumeIsolated { diagnostics?.focusRequested = true }
                let result = self.becomeFirstResponder()
                let reported = self.isFirstResponder
                MainActor.assumeIsolated {
                    diagnostics?.focusResult = "becomeFirstResponder=\(result)"
                    diagnostics?.focusReported = "\(reported)"
                }
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.7) { [weak self] in
                    let settled = self?.isFirstResponder ?? false
                    MainActor.assumeIsolated {
                        diagnostics?.focusReportedAfterSettle = "\(settled)"
                        diagnostics?.settled = true
                    }
                }
            }
        }
    }
}
