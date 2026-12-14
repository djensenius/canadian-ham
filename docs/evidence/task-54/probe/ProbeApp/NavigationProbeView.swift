import SwiftUI

/// Ordinary NavigationStack with the framework's default back item. No custom back button, no
/// toolbar customisation, and no accessibility identifier on the back control.
struct NavigationProbeView: View {
    var body: some View {
        NavigationStack {
            VStack(spacing: 16) {
                Text("nav-root")
                    .accessibilityIdentifier("nav-root-marker")
                NavigationLink("Open destination") {
                    Text("nav-destination")
                        .accessibilityIdentifier("nav-destination-marker")
                        .navigationTitle("Destination")
                        .navigationBarTitleDisplayMode(.inline)
                }
                .accessibilityIdentifier("nav-link")
            }
            .navigationTitle("Probe Root")
        }
    }
}
