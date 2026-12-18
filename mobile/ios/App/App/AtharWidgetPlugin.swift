import Foundation
import Capacitor
import WidgetKit
import ActivityKit

/// Receives today's figures from the web app and refreshes the iOS widgets.
/// Data is written to the shared App Group so the widget extension can read it.
@objc(AtharWidgetPlugin)
public class AtharWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "AtharWidgetPlugin"
    public let jsName = "AtharWidget"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise), CAPPluginMethod(name: "countdown", returnType: CAPPluginReturnPromise)]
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

    /// Starts, updates or ends the next-prayer Live Activity (opt-in from Settings).
    @objc func countdown(_ call: CAPPluginCall) {
        guard #available(iOS 16.2, *) else { call.resolve(["ok": false]); return }
        let on = call.getBool("on") ?? false
        let at = Date(timeIntervalSince1970: (call.getDouble("at") ?? 0) / 1000)
        let state = AtharCountdownAttributes.ContentState(prayer: call.getString("title") ?? "ATHAR", at: at)
        Task {
            let live = Activity<AtharCountdownAttributes>.activities
            if !on || at <= Date() { for a in live { await a.end(nil, dismissalPolicy: .immediate) }; call.resolve(["ok": true]); return }
            if let a = live.first { await a.update(ActivityContent(state: state, staleDate: at)) }
            else if ActivityAuthorizationInfo().areActivitiesEnabled {
                _ = try? Activity.request(attributes: AtharCountdownAttributes(city: call.getString("text") ?? ""), content: ActivityContent(state: state, staleDate: at))
            }
            call.resolve(["ok": true])
        }
    }
}

@available(iOS 16.1, *)
struct AtharCountdownAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable { var prayer: String; var at: Date }
    var city: String
}
