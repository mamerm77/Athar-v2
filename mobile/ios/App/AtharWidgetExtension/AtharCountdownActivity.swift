import ActivityKit
import WidgetKit
import SwiftUI

/// Same struct as in the app target (App/AtharCountdownLive.swift); ActivityKit matches them by name and shape.
@available(iOS 16.1, *)
struct AtharCountdownAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable { var prayer: String; var at: Date }
    var city: String
}

/// Lock Screen and Dynamic Island countdown to the next prayer.
@available(iOS 16.1, *)
struct AtharCountdownLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: AtharCountdownAttributes.self) { ctx in
            HStack {
                VStack(alignment: .leading) {
                    Text(ctx.state.prayer).font(.headline)
                    Text(ctx.attributes.city).font(.caption).foregroundStyle(.secondary)
                }
                Spacer()
                Text(timerInterval: Date()...ctx.state.at, countsDown: true).font(.title2.monospacedDigit()).multilineTextAlignment(.trailing)
            }.padding()
        } dynamicIsland: { ctx in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { Text(ctx.state.prayer).font(.headline) }
                DynamicIslandExpandedRegion(.trailing) { Text(timerInterval: Date()...ctx.state.at, countsDown: true).monospacedDigit() }
            } compactLeading: { Image(systemName: "moon.stars") }
              compactTrailing: { Text(timerInterval: Date()...ctx.state.at, countsDown: true).monospacedDigit().frame(maxWidth: 56) }
              minimal: { Image(systemName: "moon.stars") }
        }
    }
}
