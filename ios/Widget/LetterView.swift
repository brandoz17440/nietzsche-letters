import SwiftUI
import WidgetKit

/// The face of the widget. The app target compiles it too, so that a test build can draw it full size.
struct LetterView: View {
    let line: DailyLine
    let family: WidgetFamily

    private func serif(_ s: CGFloat, italic: Bool = false) -> Font { .custom(italic ? "OldStandardTT-Italic" : "OldStandardTT-Regular", size: s) }
    private var from: String { line.place.isEmpty ? line.date : "\(line.date), \(line.place)" }

    var body: some View {
        switch family {
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 1) {
                Text(line.text).font(serif(13)).lineLimit(3).minimumScaleFactor(0.85)
                Text(from).font(.system(size: 11)).lineLimit(1).opacity(0.8)
            }.frame(maxWidth: .infinity, alignment: .leading)
        case .accessoryInline:
            Text("\(line.who), \(line.date)")
        case .systemSmall:
            VStack(alignment: .leading, spacing: 5) {
                Text(line.text).font(serif(15)).lineSpacing(1).minimumScaleFactor(0.72)
                Spacer(minLength: 0)
                Text(from).font(.system(size: 11, weight: .medium)).lineLimit(1).minimumScaleFactor(0.8).opacity(0.9)
            }.frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading).foregroundStyle(.white)
        case .systemMedium:
            HStack(spacing: 0) {
                Color.clear.frame(width: 104)
                words(17)
            }
        default:
            VStack(spacing: 0) { words(23); Color.clear.frame(height: 168) }
        }
    }

    private func words(_ size: CGFloat) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(line.text).font(serif(size)).lineSpacing(2).minimumScaleFactor(0.7)
            VStack(alignment: .leading, spacing: 1) {
                Text(line.who).font(serif(size * 0.82, italic: true)).lineLimit(1).minimumScaleFactor(0.7)
                Text(from).font(.system(size: 12, weight: .medium)).lineLimit(1).opacity(0.9)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: family == .systemMedium ? .leading : .topLeading)
        .foregroundStyle(.white)
    }
}

/// The scene behind the words, darkened where the words sit.
struct LetterBack: View {
    let family: WidgetFamily
    private var name: String { family == .systemSmall ? "small" : family == .systemMedium ? "medium" : "large" }
    var body: some View {
        GeometryReader { g in
            ZStack {
                Image(name).resizable().scaledToFill().frame(width: g.size.width, height: g.size.height).clipped()
                switch family {
                case .systemSmall: Color(red: 0.05, green: 0.10, blue: 0.20).opacity(0.62)
                case .systemMedium: LinearGradient(colors: [.clear, ink.opacity(0.74), ink.opacity(0.80)], startPoint: UnitPoint(x: 0.22, y: 0), endPoint: UnitPoint(x: 0.62, y: 0))
                default: LinearGradient(colors: [ink.opacity(0.80), ink.opacity(0.66), .clear], startPoint: .top, endPoint: UnitPoint(x: 0.5, y: 0.60))
                }
            }
        }
    }
    private var ink: Color { Color(red: 0.05, green: 0.11, blue: 0.22) }
}
