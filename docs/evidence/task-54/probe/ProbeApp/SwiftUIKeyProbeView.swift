import SwiftUI
import UIKit

/// Same general mechanism as the compact calculator sheet: `.focusable(true)`, `.focused`, and
/// `.onKeyPress`, with focus requested asynchronously after the sheet content appears.
struct SwiftUIKeyProbeView: View {
    @StateObject private var diagnostics = ProbeDiagnostics()
    @FocusState private var hasKeyboardFocus: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("SwiftUI key probe").font(.headline)
            Rectangle()
                .fill(Color.gray.opacity(0.2))
                .frame(height: 80)
                .overlay(Text("key target"))
                .contentShape(Rectangle())
                .accessibilityIdentifier("swiftui-focus-target")
                .focusable(true)
                .focused($hasKeyboardFocus)
                .onKeyPress { press in
                    diagnostics.recordPress(
                        keyCode: "swiftui",
                        characters: press.characters
                    )
                    return .handled
                }
            DiagnosticsList(diagnostics: diagnostics)
            Spacer()
        }
        .padding()
        .background(WindowAttachmentReporter { diagnostics.windowAttached = $0 })
        .onChange(of: hasKeyboardFocus) { _, newValue in
            diagnostics.focusReported = "\(newValue)"
        }
        .onAppear {
            diagnostics.sheetPresented = true
            diagnostics.applicationState = UIApplication.shared.applicationState == .active ? "active" : "notActive"
            Task { @MainActor in
                try? await Task.sleep(for: .milliseconds(300))
                diagnostics.applicationState = UIApplication.shared.applicationState == .active ? "active" : "notActive"
                diagnostics.focusRequested = true
                hasKeyboardFocus = true
                diagnostics.focusResult = "focusStateAssigned"
                diagnostics.focusReported = "\(hasKeyboardFocus)"
                try? await Task.sleep(for: .milliseconds(700))
                diagnostics.focusReportedAfterSettle = "\(hasKeyboardFocus)"
                diagnostics.settled = true
            }
        }
    }
}
