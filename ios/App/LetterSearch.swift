import CoreSpotlight
import Foundation
import UniformTypeIdentifiers

/// Puts every letter into iPhone search, once for each version of the app. The index stays on the phone.
enum LetterSearch {
    static func index() {
        let version = (Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "") + "." + (Bundle.main.infoDictionary?["CFBundleVersion"] as? String ?? "")
        guard CSSearchableIndex.isIndexingAvailable(), UserDefaults.standard.string(forKey: "indexed") != version else { return }
        Task.detached(priority: .utility) {
            guard let u = Bundle.main.url(forResource: "search", withExtension: "json"), let d = try? Data(contentsOf: u),
                  let rows = try? JSONDecoder().decode([[String]].self, from: d) else { return }
            let index = CSSearchableIndex.default()
            do {
                try await index.deleteSearchableItems(withDomainIdentifiers: ["letters"])
                for start in stride(from: 0, to: rows.count, by: 400) {
                    try await index.indexSearchableItems(rows[start..<min(start + 400, rows.count)].filter { $0.count == 3 }.map { r in
                        let a = CSSearchableItemAttributeSet(contentType: .text)
                        a.title = r[1]; a.contentDescription = r[2]; a.keywords = ["Nietzsche", "letter"]
                        let i = CSSearchableItem(uniqueIdentifier: r[0], domainIdentifier: "letters", attributeSet: a)
                        i.expirationDate = .distantFuture
                        return i
                    })
                }
                UserDefaults.standard.set(version, forKey: "indexed")
                NSLog("letters indexed for search: %d", rows.count)
            } catch { NSLog("letters not indexed: %@", String(describing: error)) }
        }
    }
}
