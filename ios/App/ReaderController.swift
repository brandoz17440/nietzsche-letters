import SafariServices
import UIKit
import WebKit

/// Shows the letters, which live in the app's own bundle. Nothing here talks to a server.
final class ReaderController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private static let home = URL(string: "letters://app/index.html")!
    private var web: WKWebView!
    private var ready = false
    private var waiting: String?
    private var lightBar = true
    private let tick = UISelectionFeedbackGenerator()

    override var preferredStatusBarStyle: UIStatusBarStyle { lightBar ? .lightContent : .darkContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Launch")
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(BundledFiles(), forURLScheme: "letters")
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(Weak(self), name: "app")
        web = WKWebView(frame: view.bounds, configuration: c)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.isOpaque = false
        web.backgroundColor = view.backgroundColor
        web.scrollView.backgroundColor = view.backgroundColor
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.allowsLinkPreview = false
        web.navigationDelegate = self
        web.uiDelegate = self
        #if DEBUG
        web.isInspectable = true
        #endif
        view.addSubview(web)
        load(waiting)
    }

    private func load(_ hash: String?) {
        ready = false
        let u = web.configuration.userContentController
        u.removeAllUserScripts()
        u.addUserScript(WKUserScript(source: "window.__saved=\(SavedItems.shared.json);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        var parts = URLComponents(url: Self.home, resolvingAgainstBaseURL: false)!
        parts.fragment = hash
        web.load(URLRequest(url: parts.url!))
    }

    // MARK: opening a letter from the widget or from iPhone search

    func open(link: URL) {
        guard link.scheme == "nietzscheletters", link.host == "letter" else { return }
        open(letter: link.lastPathComponent)
    }

    func open(letter id: String) {
        guard id.range(of: #"^[A-Za-z0-9_-]{4,40}$"#, options: .regularExpression) != nil else { return }
        go("l-" + id)
    }

    func go(_ hash: String) {
        waiting = hash
        guard ready else { return }
        web.callAsyncJavaScript("location.hash = h", arguments: ["h": hash], in: nil, in: .page)
        waiting = nil
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        ready = true
        if let h = waiting { go(h) }
    }

    // iOS ends a web view's process when memory runs short; come back to the same page
    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) { load(webView.url?.fragment) }

    // MARK: links out

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = action.request.url, url.scheme != "letters" else { return decisionHandler(.allow) }
        decisionHandler(.cancel)
        if ["http", "https"].contains(url.scheme) { show(url) }
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url, ["http", "https"].contains(url.scheme) { show(url) }
        return nil
    }

    private func show(_ url: URL) { present(SFSafariViewController(url: url), animated: true) }

    // MARK: messages from the page (web/native.js)

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.request.url?.scheme == "letters", let m = message.body as? [String: Any], let kind = m["t"] as? String else { return }
        switch kind {
        case "save": if let k = m["k"] as? String { SavedItems.shared.set(k, m["v"] as? String) }
        case "copy": UIPasteboard.general.string = m["s"] as? String
        case "share": if let s = m["s"] as? String { share([s]) }
        case "file": if let s = m["s"] as? String, let n = m["name"] as? String { shareFile(n, s) }
        case "tick": tick.selectionChanged()
        case "bar":
            lightBar = m["light"] as? Bool ?? true
            UIView.animate(withDuration: 0.25) { self.setNeedsStatusBarAppearanceUpdate() }
        default: break
        }
    }

    #if DEBUG
    func test(_ code: String) { web.evaluateJavaScript(code) { r, e in NSLog("letters test: %@ %@", String(describing: r), String(describing: e)) } }
    #endif

    private func share(_ items: [Any]) {
        let s = UIActivityViewController(activityItems: items, applicationActivities: nil)
        s.popoverPresentationController?.sourceView = view
        s.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.maxY - 80, width: 1, height: 1)
        present(s, animated: true)
    }

    private func shareFile(_ name: String, _ text: String) {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent((name as NSString).lastPathComponent)
        do { try text.write(to: url, atomically: true, encoding: .utf8); share([url]) } catch { share([text]) }
    }
}

/// The content controller holds its handler strongly; this keeps the two from holding each other.
private final class Weak: NSObject, WKScriptMessageHandler {
    private weak var target: ReaderController?
    init(_ t: ReaderController) { target = t }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) { target?.userContentController(c, didReceive: m) }
}
