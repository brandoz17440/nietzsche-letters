#if DEBUG
import SwiftUI
import UIKit
import WidgetKit

/// Test builds only. `-go <hash>` opens a page of the app, `-link <url>` acts like a tap on the widget, `-js <code>` runs a script, `-widgets` draws the widgets full size.
enum TestScreens {
    static func root(_ reader: ReaderController) -> UIViewController? {
        let d = UserDefaults.standard
        if let h = d.string(forKey: "go") { reader.go(h) }
        if let l = d.string(forKey: "link"), let u = URL(string: l) { DispatchQueue.main.asyncAfter(deadline: .now() + 6) { reader.open(link: u) } }
        if let c = d.string(forKey: "js") { DispatchQueue.main.asyncAfter(deadline: .now() + 9) { reader.test(c) } }
        guard ProcessInfo.processInfo.arguments.contains("-widgets") else { return nil }
        return UIHostingController(rootView: Sheet())
    }
    private struct Sheet: View {
        let line = DailyLine.on(.now)
        func box(_ f: WidgetFamily, _ w: CGFloat, _ h: CGFloat, _ l: DailyLine) -> some View {
            LetterView(line: l, family: f).padding(16).frame(width: w, height: h).background(LetterBack(family: f)).clipShape(RoundedRectangle(cornerRadius: 24))
        }
        var body: some View {
            VStack(spacing: 12) {
                box(.systemLarge, 364, 382, line)
                box(.systemMedium, 364, 170, .sample)
                HStack(spacing: 24) {
                    box(.systemSmall, 170, 170, line)
                    LetterView(line: .sample, family: .accessoryRectangular).frame(width: 160, height: 72).padding(5).foregroundStyle(.white)
                }
            }.frame(maxWidth: .infinity, maxHeight: .infinity).background(Color(white: 0.35)).ignoresSafeArea()
        }
    }
}
#endif
