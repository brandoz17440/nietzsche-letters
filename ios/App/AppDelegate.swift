import AVFoundation
import CoreSpotlight
import UIKit

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // The wind and the piano sit under whatever else is playing, and the silent switch mutes them.
        try? AVAudioSession.sharedInstance().setCategory(.ambient, options: .mixWithOthers)
        return true
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let reader = ReaderController()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let w = UIWindow(windowScene: scene)
        w.backgroundColor = UIColor(named: "Launch")
        #if DEBUG
        if let test = TestScreens.root(reader) { w.rootViewController = test } else { w.rootViewController = reader }
        #else
        w.rootViewController = reader
        #endif
        window = w
        w.makeKeyAndVisible()
        if let u = options.urlContexts.first?.url { reader.open(link: u) }
        if let a = options.userActivities.first { resume(a) }
        LetterSearch.index()
    }

    func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) {
        if let u = contexts.first?.url { reader.open(link: u) }
    }

    func scene(_ scene: UIScene, continue activity: NSUserActivity) { resume(activity) }

    func sceneDidEnterBackground(_ scene: UIScene) { SavedItems.shared.flush() }

    // a letter chosen in iPhone search
    private func resume(_ a: NSUserActivity) {
        guard a.activityType == CSSearchableItemActionType, let id = a.userInfo?[CSSearchableItemActivityIdentifier] as? String else { return }
        reader.open(letter: id)
    }
}
