import SwiftUI
import WidgetKit

struct DayEntry: TimelineEntry { let date: Date; let line: DailyLine }

struct DayProvider: TimelineProvider {
    func placeholder(in context: Context) -> DayEntry { DayEntry(date: .now, line: .sample) }
    func getSnapshot(in context: Context, completion: @escaping (DayEntry) -> Void) { completion(DayEntry(date: .now, line: .on(.now))) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<DayEntry>) -> Void) {
        let cal = Calendar.current, today = cal.startOfDay(for: .now)
        let days = (0..<5).compactMap { cal.date(byAdding: .day, value: $0, to: today) }
        completion(Timeline(entries: days.map { DayEntry(date: $0, line: .on($0)) }, policy: .atEnd))
    }
}

struct EntryView: View {
    @Environment(\.widgetFamily) private var family
    let entry: DayEntry
    var body: some View {
        LetterView(line: entry.line, family: family)
            .containerBackground(for: .widget) { LetterBack(family: family) }
            .widgetURL(entry.line.url)
    }
}

@main
struct LetterOfTheDay: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "LetterOfTheDay", provider: DayProvider()) { EntryView(entry: $0) }
            .configurationDisplayName("On this day")
            .description("A line from a letter Nietzsche wrote on today’s date.")
            .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular, .accessoryInline])
    }
}
