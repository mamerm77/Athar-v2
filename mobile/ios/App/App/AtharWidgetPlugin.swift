import Foundation
import Capacitor
import WidgetKit

/// Receives today's figures from the web app and refreshes the iOS widgets.
/// Data is written to the shared App Group so the widget extension can read it.
@objc(AtharWidgetPlugin)
public class AtharWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AtharWidgetPlugin"
    public let jsName = "AtharWidget"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise)]
    static let group = "group.app.athar.mobile"

    @objc func update(_ call: CAPPluginCall) {
        guard let d = UserDefaults(suiteName: AtharWidgetPlugin.group) else { call.reject("App Group missing"); return }
        for k in ["title", "line", "next", "times", "city", "hijri", "ayah", "ayahRef"] { d.set(call.getString(k) ?? "", forKey: k) }
        for k in ["today", "goal", "dhikr", "pages", "pageGoal"] { d.set(call.getInt(k) ?? 0, forKey: k) }
        d.set(call.getInt("khatmah") ?? -1, forKey: "khatmah")
        d.set(call.getBool("rtl") ?? false, forKey: "rtl")
        if #available(iOS 14.0, *) { WidgetCenter.shared.reloadAllTimelines() }
        call.resolve(["ok": true])
    }
}
