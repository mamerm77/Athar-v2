import WidgetKit
import SwiftUI

// ATHAR widgets for iOS (WidgetKit): next prayer + istighfar, and the ayah of the day.
// Reads what the app writes into the App Group "group.app.athar.mobile".

struct Prayer: Hashable { let name: String; let at: Date; let key: String }

struct AtharEntry: TimelineEntry {
    let date: Date
    let today: Int, goal: Int, dhikr: Int, khatmah: Int, pages: Int, pageGoal: Int
    let prayers: [Prayer], rtl: Bool, city: String, ayah: String, ayahRef: String, fallback: String
    var next: Prayer? { prayers.first { $0.at > date && $0.key != "sunrise" } }
    var todayList: [Prayer] { prayers.filter { Calendar.current.isDate($0.at, inSameDayAs: date) } }
}

func readEntry(_ date: Date = Date()) -> AtharEntry {
    let d = UserDefaults(suiteName: "group.app.athar.mobile")
    var list: [Prayer] = []
    if let s = d?.string(forKey: "times"), let data = s.data(using: .utf8), let arr = try? JSONSerialization.jsonObject(with: data) as? [[Any]] {
        for e in arr where e.count >= 2 {
            let ms = (e[1] as? NSNumber)?.doubleValue ?? 0
            list.append(Prayer(name: e[0] as? String ?? "", at: Date(timeIntervalSince1970: ms / 1000), key: e.count > 2 ? (e[2] as? String ?? "") : ""))
        }
    }
    return AtharEntry(date: date, today: d?.integer(forKey: "today") ?? 0, goal: d?.integer(forKey: "goal") ?? 0, dhikr: d?.integer(forKey: "dhikr") ?? 0,
                      khatmah: d?.object(forKey: "khatmah") == nil ? -1 : d!.integer(forKey: "khatmah"), pages: d?.integer(forKey: "pages") ?? 0, pageGoal: d?.integer(forKey: "pageGoal") ?? 0,
                      prayers: list, rtl: d?.bool(forKey: "rtl") ?? false, city: d?.string(forKey: "city") ?? "", ayah: d?.string(forKey: "ayah") ?? "",
                      ayahRef: d?.string(forKey: "ayahRef") ?? "", fallback: d?.string(forKey: "next") ?? "")
}

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> AtharEntry { readEntry() }
    func getSnapshot(in context: Context, completion: @escaping (AtharEntry) -> Void) { completion(readEntry()) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<AtharEntry>) -> Void) {
        // One entry every 15 minutes for 6 hours, plus one at each prayer time, so the next prayer stays right.
        let now = Date(); var dates = Set<Date>()
        for i in 0..<24 { dates.insert(now.addingTimeInterval(Double(i) * 900)) }
        for p in readEntry(now).prayers where p.at > now && p.at < now.addingTimeInterval(6 * 3600) { dates.insert(p.at.addingTimeInterval(1)) }
        completion(Timeline(entries: dates.sorted().map { readEntry($0) }, policy: .atEnd))
    }
}

let gold = Color(red: 0.84, green: 0.71, blue: 0.43), ink = Color(red: 0.96, green: 0.92, blue: 0.87), muted = Color(red: 0.75, green: 0.79, blue: 0.76)
let bg = Color(red: 0.055, green: 0.165, blue: 0.125)

struct PrayerView: View {
    var e: AtharEntry
    @Environment(\.widgetFamily) var family
    var body: some View {
        VStack(alignment: e.rtl ? .trailing : .leading, spacing: 4) {
            if family != .systemSmall || true { Text(e.city.isEmpty ? "ATHAR | أثر" : "ATHAR · \(e.city)").font(.caption2.bold()).foregroundColor(gold) }
            if let n = e.next {
                HStack { Text(n.name).font(.headline).foregroundColor(ink); Text(n.at, style: .time).font(.headline).foregroundColor(gold) }
                Text(n.at, style: .relative).font(.caption).foregroundColor(muted)
            } else {
                Text(e.fallback.isEmpty ? (e.rtl ? "اختر مدينة في التطبيق" : "Set a location in the app") : e.fallback).font(.caption).foregroundColor(muted)
            }
            if family == .systemLarge || family == .systemMedium {
                HStack(spacing: 6) {
                    ForEach(e.todayList, id: \.self) { p in
                        let on = p.at == e.next?.at
                        VStack { Text(p.name).font(.system(size: 10)).foregroundColor(on ? gold : muted); Text(p.at, style: .time).font(.system(size: 11, weight: on ? .bold : .regular)).foregroundColor(on ? gold : ink) }.frame(maxWidth: .infinity)
                    }
                }
            }
            Text("\(e.rtl ? "الاستغفار اليوم" : "Istighfar today") · \(e.today)\(e.goal > 0 ? " / \(e.goal)" : "")").font(.caption).foregroundColor(ink)
            if e.goal > 0 { ProgressView(value: min(1, Double(e.today) / Double(max(1, e.goal)))).tint(gold) }
            if family == .systemLarge {
                Text(e.ayah).font(.system(size: 16)).foregroundColor(ink).multilineTextAlignment(.center).padding(.top, 6)
                Text(e.ayahRef).font(.caption2).foregroundColor(muted)
            }
        }
        .padding(12)
        .environment(\.layoutDirection, e.rtl ? .rightToLeft : .leftToRight)
        .widgetBackground(bg)
    }
}

struct AyahView: View {
    var e: AtharEntry
    var body: some View {
        VStack(spacing: 6) {
            Text(e.rtl ? "آية اليوم" : "Ayah of the day").font(.caption2.bold()).foregroundColor(gold)
            Text(e.ayah.isEmpty ? (e.rtl ? "افتح أثر مرة واحدة لتظهر آية اليوم" : "Open ATHAR once to show today's ayah") : e.ayah)
                .font(.system(size: 17)).foregroundColor(ink).multilineTextAlignment(.center).minimumScaleFactor(0.6)
            Text(e.ayahRef).font(.caption2).foregroundColor(muted)
        }.padding(12).widgetBackground(bg)
    }
}

extension View {
    @ViewBuilder func widgetBackground(_ c: Color) -> some View {
        if #available(iOS 17.0, *) { containerBackground(c, for: .widget) } else { background(c) }
    }
}

struct AtharPrayerWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AtharPrayer", provider: Provider()) { PrayerView(e: $0) }
            .configurationDisplayName("ATHAR · Prayer").description("Next prayer, today's prayers and istighfar.")
            .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}

struct AtharAyahWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "AtharAyah", provider: Provider()) { AyahView(e: $0) }
            .configurationDisplayName("ATHAR · Ayah").description("The ayah of the day.")
            .supportedFamilies([.systemMedium, .systemLarge])
    }
}

@main
struct AtharWidgets: WidgetBundle {
    var body: some Widget {
        AtharPrayerWidget(); AtharAyahWidget()
        if #available(iOS 16.1, *) { AtharCountdownLiveActivity() }
    }
}
