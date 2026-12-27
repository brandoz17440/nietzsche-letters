import Foundation

/// One line from a letter Nietzsche wrote on this day of the year.
struct DailyLine: Equatable {
    let slug, who, date, place, text: String
    var url: URL { URL(string: "nietzscheletters://letter/\(slug)")! }

    static let sample = DailyLine(slug: "BVN-1881-124", who: "To Paul Rée", date: "8 July 1881", place: "Sils-Maria",
                                  text: "In the end, my dear brave friend, we are a pair of capable swimmers after all.")

    private static let table: [String: [[String]]] = {
        guard let u = Bundle.main.url(forResource: "daily", withExtension: "json"), let d = try? Data(contentsOf: u) else { return [:] }
        return (try? JSONDecoder().decode([String: [[String]]].self, from: d)) ?? [:]
    }()

    /// Several letters can share a day, so the choice moves on each year.
    static func on(_ day: Date) -> DailyLine {
        var cal = Calendar(identifier: .gregorian); cal.timeZone = .current
        let c = cal.dateComponents([.year, .month, .day], from: day)
        let key = String(format: "%02d-%02d", c.month ?? 1, c.day ?? 1)
        guard let rows = table[key], !rows.isEmpty else { return sample }
        let r = rows[(c.year ?? 0) % rows.count]
        return r.count == 5 ? DailyLine(slug: r[0], who: r[1], date: r[2], place: r[3], text: r[4]) : sample
    }
}
