import XCTest

/// TASK-54 isolation probe tests. Three methods only. Assertions on the probe are observations:
/// a failure on one device type is data, and nothing here is retried or relaxed.
@MainActor
final class ProbeUITests: XCTestCase {
    private static let diagnosticIdentifiers = [
        "diag-sheet", "diag-window", "diag-app-state", "diag-focus-requested", "diag-focus-result",
        "diag-focus-reported", "diag-focus-settled", "diag-settled", "diag-press-count",
        "diag-key-code", "diag-characters", "diag-value", "diag-device"
    ]

    override func setUp() {
        continueAfterFailure = true
    }

    // MARK: Keyboard probes

    func testSwiftUISheetKeyPressProbe() throws {
        try runKeyboardProbe(mode: "swiftui")
    }

    func testUIKitResponderKeyPressProbe() throws {
        try runKeyboardProbe(mode: "uikit")
    }

    private func runKeyboardProbe(mode: String) throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ProbeMode", mode]
        app.launch()
        defer { app.terminate() }
        attachEnvironment(app, name: "environment-\(mode)")

        XCTAssertTrue(app.buttons["open-probe"].waitForExistence(timeout: 10), "Expected the Open probe button")
        app.buttons["open-probe"].tap()

        // Intermediate observations only: none of these proves key delivery.
        let sheetShown = app.staticTexts["diag-sheet"].waitForExistence(timeout: 10)
        XCTAssertTrue(sheetShown, "Expected the probe sheet diagnostics")
        let settled = waitForLabel(app.staticTexts["diag-settled"], toEqual: "settled=true", timeout: 10)
        let before = diagnosticsSnapshot(app)
        attach(before, name: "diagnostics-before-key-\(mode)")
        attach(app.debugDescription, name: "hierarchy-before-key-\(mode)")
        XCTAssertTrue(settled, "Probe focus sequence did not settle; diagnostics: \(before)")
        XCTAssertTrue(before.contains("windowAttached=true"), "window not attached: \(before)")
        XCTAssertTrue(before.contains("applicationState=active"), "app not active: \(before)")
        XCTAssertTrue(before.contains("focusRequested=true"), "focus never requested: \(before)")
        // Reported focus (focusResult/focusReported*) is an observation, not delivery proof; it is
        // recorded in the attachment above and does not gate the send.

        // Only the SDK key-synthesis API; no tap or focus call from the test.
        app.typeKey("7", modifierFlags: [])
        _ = waitForCount(app, atLeast: 1, timeout: 5)

        let after = diagnosticsSnapshot(app)
        attach(after, name: "diagnostics-after-key-\(mode)")
        attach(app.debugDescription, name: "hierarchy-after-key-\(mode)")
        let count = pressCount(app)
        XCTAssertGreaterThanOrEqual(count, 1, "The app received no key press after app.typeKey; diagnostics: \(after)")
        XCTAssertTrue(after.contains("value=7"), "Expected the received key value 7; diagnostics: \(after)")
    }

    // MARK: Navigation probe

    func testDefaultNavigationBackProbe() throws {
        let app = XCUIApplication()
        app.launchArguments += ["-ProbeMode", "nav"]
        app.launch()
        defer { app.terminate() }
        attachEnvironment(app, name: "environment-nav")

        XCTAssertTrue(app.staticTexts["nav-root-marker"].waitForExistence(timeout: 10), "Expected the root marker")
        app.buttons["nav-link"].tap()
        XCTAssertTrue(app.staticTexts["nav-destination-marker"].waitForExistence(timeout: 10), "Expected the destination marker")

        let inventory = buttonInventory(app)
        attach(inventory, name: "button-inventory-destination")
        attach(app.debugDescription, name: "hierarchy-destination")
        let navigationBarBack = app.navigationBars.buttons.firstMatch
        let toolbarButtons = app.toolbars.buttons
        let navBarBackExists = navigationBarBack.exists
        let toolbarBackExists = toolbarButtons.firstMatch.exists
        attach("navigationBars.buttons.count=\(app.navigationBars.buttons.count) exists=\(navBarBackExists)\n"
            + "toolbars.buttons.count=\(toolbarButtons.count) exists=\(toolbarBackExists)\n"
            + "BackButton(identifier) anywhere exists=\(app.buttons["BackButton"].exists)\n\n\(inventory)",
            name: "back-query-results")
        // The existing app helper queries navigationBars.buttons only; record that result as an observation.
        XCTAssertTrue(navBarBackExists, "No back button under navigationBars; inventory:\n\(inventory)")

        let backControl: XCUIElement
        if navBarBackExists {
            backControl = navigationBarBack
        } else if toolbarBackExists {
            backControl = toolbarButtons.firstMatch
        } else {
            backControl = app.buttons["BackButton"].firstMatch
        }
        if backControl.exists {
            backControl.tap()
            XCTAssertTrue(app.staticTexts["nav-root-marker"].waitForExistence(timeout: 10),
                          "Tapping the exposed back control did not return to the root")
        } else {
            XCTFail("No exposed back control of any kind; the root cannot be returned to through XCTest; inventory:\n\(inventory)")
        }
    }

    // MARK: Helpers

    private func diagnosticsSnapshot(_ app: XCUIApplication) -> String {
        Self.diagnosticIdentifiers.map { identifier in
            let element = app.staticTexts[identifier]
            return element.exists ? element.label : "\(identifier)=<missing>"
        }.joined(separator: "\n")
    }

    private func pressCount(_ app: XCUIApplication) -> Int {
        let label = app.staticTexts["diag-press-count"].label
        return Int(label.replacingOccurrences(of: "pressCount=", with: "")) ?? -1
    }

    private func waitForCount(_ app: XCUIApplication, atLeast minimum: Int, timeout: TimeInterval) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        while Date() < deadline {
            if pressCount(app) >= minimum { return true }
            RunLoop.current.run(until: Date().addingTimeInterval(0.2))
        }
        return pressCount(app) >= minimum
    }

    private func waitForLabel(_ element: XCUIElement, toEqual expected: String, timeout: TimeInterval) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        while Date() < deadline {
            if element.exists && element.label == expected { return true }
            RunLoop.current.run(until: Date().addingTimeInterval(0.2))
        }
        return element.exists && element.label == expected
    }

    private func buttonInventory(_ app: XCUIApplication) -> String {
        let buttons = app.descendants(matching: .button).allElementsBoundByIndex
        return buttons.enumerated().map { index, button in
            "[\(index)] label='\(button.label)' identifier='\(button.identifier)' frame=\(button.frame) hittable=\(button.isHittable)"
        }.joined(separator: "\n")
    }

    private func attachEnvironment(_ app: XCUIApplication, name: String) {
        let environment = ProcessInfo.processInfo.environment
        attach("""
        SIMULATOR_MODEL_IDENTIFIER=\(environment["SIMULATOR_MODEL_IDENTIFIER"] ?? "?")
        SIMULATOR_RUNTIME_VERSION=\(environment["SIMULATOR_RUNTIME_VERSION"] ?? "?")
        SIMULATOR_RUNTIME_BUILD_VERSION=\(environment["SIMULATOR_RUNTIME_BUILD_VERSION"] ?? "?")
        SIMULATOR_DEVICE_NAME=\(environment["SIMULATOR_DEVICE_NAME"] ?? "?")
        app.frame=\(app.frame)
        """, name: name)
    }

    private func attach(_ text: String, name: String) {
        let attachment = XCTAttachment(string: text)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }
}
