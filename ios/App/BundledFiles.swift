import Foundation
import WebKit

/// Answers letters://app/… from the "web" folder inside the app.
final class BundledFiles: NSObject, WKURLSchemeHandler {
    private let root = Bundle.main.bundleURL.appendingPathComponent("web", isDirectory: true).standardizedFileURL
    private let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8", "json": "application/json; charset=utf-8",
                         "woff2": "font/woff2", "jpg": "image/jpeg", "png": "image/png", "svg": "image/svg+xml", "mp3": "audio/mpeg"]
    private let queue = DispatchQueue(label: "letters.files", qos: .userInitiated, attributes: .concurrent)
    private var live = Set<ObjectIdentifier>()   // main thread only

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        let id = ObjectIdentifier(task as AnyObject)
        live.insert(id)
        let url = task.request.url!
        queue.async {
            let file = self.root.appendingPathComponent(url.path).standardizedFileURL
            let data = file.path.hasPrefix(self.root.path + "/") ? try? Data(contentsOf: file, options: .mappedIfSafe) : nil
            DispatchQueue.main.async {
                guard self.live.remove(id) != nil else { return }
                let head = ["Content-Type": self.types[file.pathExtension] ?? "application/octet-stream", "Content-Length": String(data?.count ?? 0), "Cache-Control": "no-cache"]
                task.didReceive(HTTPURLResponse(url: url, statusCode: data == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: head)!)
                task.didReceive(data ?? Data())
                task.didFinish()
            }
        }
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) { live.remove(ObjectIdentifier(task as AnyObject)) }
}
