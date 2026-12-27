import Foundation

/// A second copy of the reader's bookmarks, notes, gleanings and settings, in a file iOS will not clear and iCloud Backup includes.
final class SavedItems {
    static let shared = SavedItems()
    private let file: URL
    private var items: [String: String]
    private var pending: DispatchWorkItem?

    private init() {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        file = dir.appendingPathComponent("saved.json")
        items = (try? JSONDecoder().decode([String: String].self, from: Data(contentsOf: file))) ?? [:]
    }

    var json: String { (try? JSONEncoder().encode(items)).flatMap { String(data: $0, encoding: .utf8) } ?? "{}" }

    func set(_ key: String, _ value: String?) {
        guard key.hasPrefix("nl."), items[key] != value else { return }
        items[key] = value
        pending?.cancel()
        let w = DispatchWorkItem { [weak self] in self?.flush() }
        pending = w
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4, execute: w)
    }

    func flush() {
        guard pending != nil else { return }
        pending?.cancel(); pending = nil
        try? JSONEncoder().encode(items).write(to: file, options: .atomic)
    }
}
