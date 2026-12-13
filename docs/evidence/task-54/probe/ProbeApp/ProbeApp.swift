import SwiftUI

/// TASK-54 isolation probe. Standalone: no CanadianHam code, data, network or entitlements.
/// The mode is chosen by the `-ProbeMode swiftui|uikit|nav` launch argument.
@main
struct ProbeApp: App {
    var body: some Scene {
        WindowGroup {
            ProbeRoot(mode: ProbeMode.current)
        }
    }
}

enum ProbeMode: String {
    case swiftui
    case uikit
    case nav

    static var current: ProbeMode {
        let arguments = ProcessInfo.processInfo.arguments
        if let index = arguments.firstIndex(of: "-ProbeMode"), index + 1 < arguments.count,
           let mode = ProbeMode(rawValue: arguments[index + 1]) {
            return mode
        }
        return .swiftui
    }
}

struct ProbeRoot: View {
    let mode: ProbeMode
    @State private var isPresented = false

    var body: some View {
        switch mode {
        case .nav:
            NavigationProbeView()
        case .swiftui, .uikit:
            VStack(spacing: 16) {
                Text("probe-root-\(mode.rawValue)")
                    .accessibilityIdentifier("probe-root-marker")
                Button("Open probe") { isPresented = true }
                    .accessibilityIdentifier("open-probe")
            }
            .sheet(isPresented: $isPresented) {
                switch mode {
                case .swiftui: SwiftUIKeyProbeView()
                default: UIKitKeyProbeView()
                }
            }
        }
    }
}
