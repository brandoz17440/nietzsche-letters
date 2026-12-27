import CoreSpotlight
import UIKit
import UniformTypeIdentifiers

/// Puts every letter into iPhone search, once for each version of the app. The index stays on the phone.
/// The work goes in batches and picks up where it stopped if the reader leaves the app half way.
enum LetterSearch {
    private static let batch = 300

    static func index() {
        let info = Bundle.main.infoDictionary ?? [:], store = UserDefaults.standard
        let version = "\(info["CFBundleShortVersionString"] ?? "").\(info["CFBundleVersion"] ?? "")"
        if store.string(forKey: "searchVersion") != version { store.set(version, forKey: "searchVersion"); store.set(0, forKey: "searchDone") }
        guard CSSearchableIndex.isIndexingAvailable() else { NSLog("letters search: not available here"); return }
        var hold = UIBackgroundTaskIdentifier.invalid
        hold = UIApplication.shared.beginBackgroundTask { UIApplication.shared.endBackgroundTask(hold); hold = .invalid }
        DispatchQueue.global(qos: .utility).async {
            guard let u = Bundle.main.url(forResource: "search", withExtension: "json"), let d = try? Data(contentsOf: u),
                  let rows = try? JSONDecoder().decode([[String]].self, from: d) else { NSLog("letters search: the list did not load"); return }
            NSLog("letters search: starting at %d of %d", store.integer(forKey: "searchDone"), rows.count)
            next(rows, from: store.integer(forKey: "searchDone")) {
                DispatchQueue.main.async { if hold != .invalid { UIApplication.shared.endBackgroundTask(hold); hold = .invalid } }
            }
        }
    }

    private static func next(_ rows: [[String]], from start: Int, done: @escaping () -> Void) {
        guard start < rows.count else { return done() }
        let end = min(start + batch, rows.count)
        let items = rows[start..<end].filter { $0.count == 3 }.map { r -> CSSearchableItem in
            let a = CSSearchableItemAttributeSet(contentType: .text)
            a.title = r[1]; a.contentDescription = r[2]; a.keywords = ["Nietzsche", "letter"]
            let i = CSSearchableItem(uniqueIdentifier: r[0], domainIdentifier: "letters", attributeSet: a)
            i.expirationDate = .distantFuture
            return i
        }
        CSSearchableIndex.default().indexSearchableItems(items) { error in
            if let error { NSLog("letters search: stopped at %d, %@", start, error.localizedDescription); return done() }
            UserDefaults.standard.set(end, forKey: "searchDone")
            if end == rows.count || start == 0 { NSLog("letters search: %d letters in the index", end) }
            next(rows, from: end, done: done)
        }
    }
}
