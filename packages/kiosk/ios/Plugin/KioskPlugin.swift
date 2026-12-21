import Capacitor
import UIKit

/// iOS Guided Access. An app may start it by itself only on a supervised iPad whose device management allows it
/// ("autonomous single app mode"); on any other iPad an adult starts it with three presses of the side or Home button.
@objc(KioskPlugin)
public class KioskPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "KioskPlugin"
    public let jsName = "Kiosk"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]

    private func managed(_ key: String) -> Bool {
        let set = UserDefaults.standard.dictionary(forKey: "com.apple.configuration.managed")
        return set?[key] as? Bool ?? false
    }

    @objc func status(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            // iOS doesn't tell an app whether it may lock itself, so device management says so in its settings.
            call.resolve([
                "mode": UIAccessibility.isGuidedAccessEnabled ? "locked" : "off",
                "allowed": self.managed("self_lock"),
                "shared": self.managed("shared_tablet")
            ])
        }
    }

    @objc func start(_ call: CAPPluginCall) { request(true, call) }
    @objc func stop(_ call: CAPPluginCall) { request(false, call) }

    private func request(_ on: Bool, _ call: CAPPluginCall) {
        DispatchQueue.main.async {
            UIAccessibility.requestGuidedAccessSession(enabled: on) { done in
                if done { call.resolve() } else { call.reject("This iPad needs an adult to change Guided Access.") }
            }
        }
    }
}
