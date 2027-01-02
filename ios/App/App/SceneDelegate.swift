import UIKit
import Capacitor
import WebKit
import StoreKit
import UserNotifications
import PhotosUI
import Vision
import CoreImage

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        // Deep link on a cold start (studiotypo://templates/valentine): handed to the page once it loads
        if let url = connectionOptions.urlContexts.first?.url { MainViewController.pendingDeepLink = url.absoluteString }
        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = MainViewController()
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
        if let url = URLContexts.first?.url { (window?.rootViewController as? MainViewController)?.openDeepLink(url.absoluteString) }
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}


// MARK: - Studio Typo: native Liquid Glass tab bar

/// Bridge view controller. Talks to the web app over a plain WKScriptMessageHandler ("glassBar"),
/// so it does not depend on Capacitor plugin registration.
class MainViewController: CAPBridgeViewController, WKScriptMessageHandler {
    private var glassBar: GlassBarView?
    private var pickId = ""
    fileprivate var pickLimit = 1
    private var topView: GlassTopView?

    /// Deep link that arrived before the page was loaded (cold start)
    static var pendingDeepLink: String?

    /// Hand a deep link (studiotypo://templates/valentine) to the page: window.__deepLink opens that template group
    func openDeepLink(_ url: String) {
        let safe = url.replacingOccurrences(of: "\\", with: "").replacingOccurrences(of: "'", with: "")
        DispatchQueue.main.async {
            self.webView?.evaluateJavaScript("window.__deepLink?window.__deepLink('\(safe)'):(window.__pendingDeepLink='\(safe)')", completionHandler: nil)
        }
    }

    override func capacitorDidLoad() {
        if let dl = MainViewController.pendingDeepLink {
            let safe = dl.replacingOccurrences(of: "\\", with: "").replacingOccurrences(of: "'", with: "")
            webView?.configuration.userContentController.addUserScript(WKUserScript(source: "window.__pendingDeepLink='\(safe)';", injectionTime: .atDocumentStart, forMainFrameOnly: true))
            MainViewController.pendingDeepLink = nil
        }
        webView?.configuration.userContentController.add(self, name: "glassBar")
        webView?.configuration.userContentController.add(self, name: "igStory")
        webView?.configuration.userContentController.add(self, name: "pickPhoto")
        webView?.configuration.userContentController.add(self, name: "appReview")
        webView?.configuration.userContentController.add(self, name: "remind")
        webView?.configuration.userContentController.add(self, name: "cutout")
        // TestFlight builds carry a sandbox receipt: tell the page, so seasonal content (Valentine's) can be tested early
        if Bundle.main.appStoreReceiptURL?.lastPathComponent == "sandboxReceipt" {
            webView?.configuration.userContentController.addUserScript(WKUserScript(source: "window.__TESTFLIGHT=true;", injectionTime: .atDocumentStart, forMainFrameOnly: true))
            webView?.evaluateJavaScript("window.__TESTFLIGHT=true;window.STORY&&STORY.refreshTpl&&STORY.refreshTpl()", completionHandler: nil)
        }
    }

    // MARK: App Store rating prompt (iOS decides whether it actually shows, at most 3x a year)
    private func askReview() {
        DispatchQueue.main.async {
            if let scene = self.view.window?.windowScene { SKStoreReviewController.requestReview(in: scene) }
        }
    }

    // MARK: Advent morning reminders: one local notification per remaining day, at 08:00
    private func remindDone(_ ok: Bool) {
        DispatchQueue.main.async {
            self.webView?.evaluateJavaScript("window.__remindDone&&window.__remindDone(\(ok))", completionHandler: nil)
        }
    }

    private func handleRemind(_ body: [String: Any]) {
        let center = UNUserNotificationCenter.current()
        let cmd = (body["cmd"] as? String) ?? ""
        center.getPendingNotificationRequests { reqs in
            center.removePendingNotificationRequests(withIdentifiers: reqs.map { $0.identifier }.filter { $0.hasPrefix("advent-") })
            guard cmd == "on" else { self.remindDone(true); return }
            center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
                guard granted else { self.remindDone(false); return }
                let items = (body["items"] as? [[String: Any]]) ?? []
                for it in items {
                    func n(_ k: String) -> Int { (it[k] as? NSNumber)?.intValue ?? 0 }
                    var dc = DateComponents()
                    dc.year = n("y"); dc.month = n("m"); dc.day = n("d"); dc.hour = n("h") == 0 ? 8 : n("h"); dc.minute = 0
                    let c = UNMutableNotificationContent()
                    c.title = (it["title"] as? String) ?? "Studio Typo"
                    c.body = (it["body"] as? String) ?? ""
                    c.sound = .default
                    let req = UNNotificationRequest(identifier: "advent-\(n("y"))-\(n("m"))-\(n("d"))", content: c,
                                                    trigger: UNCalendarNotificationTrigger(dateMatching: dc, repeats: false))
                    center.add(req, withCompletionHandler: nil)
                }
                self.remindDone(true)
            }
        }
    }


    // MARK: Instagram "Share to Stories" (sticker + optional background via the pasteboard)
    private func igDone(_ ok: Bool, _ why: String) {
        let safe = why.replacingOccurrences(of: "'", with: "")
        DispatchQueue.main.async {
            self.webView?.evaluateJavaScript("window.__igStoryDone&&window.__igStoryDone(\(ok),'\(safe)')", completionHandler: nil)
        }
    }

    private func shareToInstagram(_ body: [String: Any]) {
        let appID = ((Bundle.main.object(forInfoDictionaryKey: "FacebookAppID") as? String) ?? "").trimmingCharacters(in: .whitespaces)
        guard !appID.isEmpty, appID.allSatisfy({ $0.isNumber }) else { igDone(false, "noappid"); return }
        guard let url = URL(string: "instagram-stories://share?source_application=\(appID)"),
              UIApplication.shared.canOpenURL(url) else { igDone(false, "noinstagram"); return }
        var item: [String: Any] = ["com.instagram.sharedSticker.appID": appID]
        if let s = body["sticker"] as? String, let d = Data(base64Encoded: s) { item["com.instagram.sharedSticker.stickerImage"] = d }
        if let b = body["background"] as? String, let d = Data(base64Encoded: b) { item["com.instagram.sharedSticker.backgroundImage"] = d }
        if let t = body["top"] as? String { item["com.instagram.sharedSticker.backgroundTopColor"] = t }
        if let t = body["bottom"] as? String { item["com.instagram.sharedSticker.backgroundBottomColor"] = t }
        guard item.count > 1 else { igDone(false, "empty"); return }
        UIPasteboard.general.setItems([item], options: [.expirationDate: Date().addingTimeInterval(300)])
        UIApplication.shared.open(url, options: [:]) { ok in self.igDone(ok, ok ? "" : "openfailed") }
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "appReview" { askReview(); return }
        if message.name == "cutout" { handleCutout((message.body as? [String: Any]) ?? [:]); return }
        if message.name == "remind" { handleRemind((message.body as? [String: Any]) ?? [:]); return }
        if message.name == "pickPhoto" {
            let body = (message.body as? [String: Any]) ?? [:]
            presentPhotoPicker((body["id"] as? String) ?? "", limit: (body["limit"] as? Int) ?? 1)
            return
        }
        if message.name == "igStory" {
            let body = (message.body as? [String: Any]) ?? [:]
            if (body["cmd"] as? String) == "check" {
                let appID = ((Bundle.main.object(forInfoDictionaryKey: "FacebookAppID") as? String) ?? "").trimmingCharacters(in: .whitespaces)
                let ok = !appID.isEmpty && appID.allSatisfy({ $0.isNumber })
                    && UIApplication.shared.canOpenURL(URL(string: "instagram-stories://share")!)
                webView?.evaluateJavaScript("window.__igReady&&window.__igReady(\(ok))", completionHandler: nil)
                return
            }
            shareToInstagram(body); return
        }
        guard message.name == "glassBar", let body = message.body as? [String: Any] else { return }
        let cmd = (body["cmd"] as? String) ?? ""
        if cmd == "hide" {
            glassBar?.isHidden = true
            return
        }
        if cmd == "topHide" {
            topView?.isHidden = true
            return
        }
        if cmd == "top" {
            handleTop(body)
            return
        }
        guard cmd == "show", let web = webView else { return }
        let rawItems = (body["items"] as? [[String: Any]]) ?? []
        let items: [(String, String, String)] = rawItems.map {
            (($0["id"] as? String) ?? "", ($0["label"] as? String) ?? "", ($0["icon"] as? String) ?? "circle")
        }
        let selected = (body["selected"] as? String) ?? ""
        let f = (body["frame"] as? [String: Any]) ?? [:]
        func n(_ k: String) -> CGFloat {
            if let v = f[k] as? NSNumber { return CGFloat(truncating: v) }
            return 0
        }
        let rect = CGRect(x: n("x"), y: n("y"), width: n("w"), height: n("h"))
        guard rect.width > 10, rect.height > 10, !items.isEmpty else { return }
        let span = web.convert(CGRect(x: n("bx"), y: 0, width: n("bw") > 10 ? n("bw") : rect.width, height: 1), to: view)
        if glassBar == nil {
            let b = GlassBarView(frame: .zero)
            b.onTap = { [weak self] id in
                let safe = id.replacingOccurrences(of: "'", with: "")
                self?.webView?.evaluateJavaScript("window.__glassTap&&window.__glassTap('\(safe)')", completionHandler: nil)
            }
            view.addSubview(b)
            glassBar = b
        }
        guard let bar = glassBar else { return }
        let target = web.convert(rect, to: view)
        bar.effects = (body["fx"] as? [String: String]) ?? [:]
        let wasHidden = bar.isHidden
        bar.isHidden = false
        bar.update(items: items, selected: selected, frame: target, span: span, in: view)
        view.bringSubviewToFront(bar)
        if wasHidden {
            bar.alpha = 0
            UIView.animate(withDuration: 0.18) { bar.alpha = 1 }
        }
        if let t = topView { view.bringSubviewToFront(t) }
        web.evaluateJavaScript("window.__glassAck&&window.__glassAck()", completionHandler: nil)
    }

    private func handleTop(_ body: [String: Any]) {
        guard let web = webView else { return }
        let raw = (body["buttons"] as? [[String: Any]]) ?? []
        if topView == nil {
            let t = GlassTopView(frame: view.bounds)
            t.onTap = { [weak self] id in
                let safe = id.replacingOccurrences(of: "'", with: "")
                self?.webView?.evaluateJavaScript("window.__glassTopTap&&window.__glassTopTap('\(safe)')", completionHandler: nil)
            }
            view.addSubview(t)
            topView = t
        }
        guard let tv = topView else { return }
        tv.frame = view.bounds
        tv.isHidden = false
        let specs: [GlassTopView.Spec] = raw.compactMap { d in
            guard let id = d["id"] as? String, let r = d["frame"] as? [String: Any] else { return nil }
            func n(_ k: String) -> CGFloat {
                if let v = r[k] as? NSNumber { return CGFloat(truncating: v) }
                return 0
            }
            let rect = web.convert(CGRect(x: n("x"), y: n("y"), width: n("w"), height: n("h")), to: view)
            return GlassTopView.Spec(
                id: id, frame: rect,
                symbol: (d["icon"] as? String) ?? "",
                title: (d["title"] as? String) ?? "",
                prominent: (d["prominent"] as? Bool) ?? false,
                tint: colorFromHex((d["tint"] as? String) ?? ""),
                fg: colorFromHex((d["fg"] as? String) ?? ""),
                enabled: (d["enabled"] as? Bool) ?? true,
                busy: (d["busy"] as? Bool) ?? false)
        }
        tv.apply(specs)
        view.bringSubviewToFront(tv)
        web.evaluateJavaScript("window.__glassTopAck&&window.__glassTopAck()", completionHandler: nil)
    }
}

func colorFromHex(_ s: String) -> UIColor? {
    var h = s.trimmingCharacters(in: .whitespaces)
    if h.hasPrefix("#") { h.removeFirst() }
    guard h.count == 6, let v = UInt32(h, radix: 16) else { return nil }
    return UIColor(red: CGFloat((v >> 16) & 0xFF) / 255, green: CGFloat((v >> 8) & 0xFF) / 255, blue: CGFloat(v & 0xFF) / 255, alpha: 1)
}

/// Top bar buttons as system Liquid Glass buttons (iOS 26+), placed exactly over the web buttons.
final class GlassTopView: UIView {
    struct Spec {
        let id: String
        let frame: CGRect
        let symbol: String
        let title: String
        let prominent: Bool
        let tint: UIColor?
        let fg: UIColor?
        let enabled: Bool
        let busy: Bool
    }
    var onTap: ((String) -> Void)?
    private var buttons: [String: UIButton] = [:]

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = .clear
        overrideUserInterfaceStyle = .dark
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        let v = super.hitTest(point, with: event)
        return v === self ? nil : v
    }

    private func baseConfig(_ prominent: Bool) -> UIButton.Configuration {
        #if compiler(>=6.2)
        if #available(iOS 26.0, *) {
            return prominent ? UIButton.Configuration.prominentGlass() : UIButton.Configuration.glass()
        }
        #endif
        return prominent ? UIButton.Configuration.filled() : UIButton.Configuration.gray()
    }

    func apply(_ specs: [Spec]) {
        let ids = Set(specs.map { $0.id })
        for (id, b) in buttons where !ids.contains(id) {
            b.removeFromSuperview()
            buttons[id] = nil
        }
        for s in specs {
            let b: UIButton
            if let existing = buttons[s.id] {
                b = existing
            } else {
                b = UIButton(type: .system)
                let id = s.id
                b.addAction(UIAction { [weak self] _ in
                    UIImpactFeedbackGenerator(style: .light).impactOccurred()
                    self?.onTap?(id)
                }, for: .touchUpInside)
                addSubview(b)
                buttons[s.id] = b
            }
            var cfg = baseConfig(s.prominent)
            if !s.symbol.isEmpty {
                cfg.image = UIImage(systemName: s.symbol, withConfiguration: UIImage.SymbolConfiguration(pointSize: 16, weight: .semibold))
            }
            cfg.title = s.title.isEmpty ? nil : s.title
            cfg.imagePadding = 6
            cfg.cornerStyle = .capsule
            cfg.showsActivityIndicator = s.busy
            cfg.contentInsets = NSDirectionalEdgeInsets(top: 0, leading: 4, bottom: 0, trailing: 4)
            cfg.titleTextAttributesTransformer = UIConfigurationTextAttributesTransformer { inc in
                var out = inc
                out.font = UIFont.systemFont(ofSize: 16, weight: .semibold)
                return out
            }
            if let fg = s.fg { cfg.baseForegroundColor = fg }
            if !s.prominent, s.fg == nil { cfg.baseForegroundColor = .white }
            b.configuration = cfg
            if let t = s.tint { b.tintColor = t }
            b.isEnabled = s.enabled
            b.alpha = s.enabled ? 1 : 0.45
            b.frame = s.frame
        }
    }
}

final class GlassBarView: UIView, UITabBarDelegate {
    var onTap: ((String) -> Void)?
    private let effectView: UIVisualEffectView
    private let lens = UIView()
    private let stack = UIStackView()
    private var ids: [String] = []
    private var buttons: [UIButton] = []
    private var signature = ""
    private var selectedId = ""
    private let accent = UIColor(red: 0.949, green: 0.420, blue: 0.314, alpha: 1)
    /// On iOS 26+ a real system UITabBar is used: Apple draws the Liquid Glass capsule and the sliding lens itself.
    private var systemBar: UITabBar?
    /// 2.1: per-tab SF Symbol effect ("bounce", "wiggle", "layers" = bounce by layer), sent by the Story tool bar. Empty = no effect.
    var effects: [String: String] = [:]

    override init(frame: CGRect) {
        effectView = UIVisualEffectView(effect: UIBlurEffect(style: .systemUltraThinMaterialDark))
        super.init(frame: frame)
        overrideUserInterfaceStyle = .dark
        backgroundColor = .clear
        if #available(iOS 26.0, *) {
            let tb = UITabBar()
            tb.delegate = self
            tb.tintColor = accent
            tb.unselectedItemTintColor = UIColor.white.withAlphaComponent(0.92)
            tb.overrideUserInterfaceStyle = .dark
            addSubview(tb)
            systemBar = tb
            return
        }
        layer.shadowColor = UIColor.black.cgColor
        layer.shadowOpacity = 0.28
        layer.shadowRadius = 18
        layer.shadowOffset = CGSize(width: 0, height: 8)
        addSubview(effectView)
        lens.backgroundColor = UIColor.white.withAlphaComponent(0.14)
        lens.layer.cornerCurve = .continuous
        lens.alpha = 0
        effectView.contentView.addSubview(lens)
        stack.axis = .horizontal
        stack.distribution = .fillEqually
        stack.alignment = .fill
        effectView.contentView.addSubview(stack)
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }

    /// rect = where the web tab bar sits; container = the view controller's view.
    func update(items: [(String, String, String)], selected: String, frame rect: CGRect, span: CGRect, in container: UIView) {
        let sig = items.map { "\($0.0)/\($0.1)/\($0.2)" }.joined(separator: "|")
        if let tb = systemBar {
            let W = container.bounds.width, H = container.bounds.height
            frame = CGRect(x: 0, y: 0, width: W, height: H)
            isUserInteractionEnabled = true
            if sig != signature {
                signature = sig
                ids = items.map { $0.0 }
                tb.items = items.enumerated().map { (i, it) in
                    UITabBarItem(title: it.1, image: UIImage(systemName: it.2) ?? UIImage(systemName: "circle"), tag: i)
                }
            }
            let h = tb.sizeThatFits(CGSize(width: span.width, height: H)).height
            tb.frame = CGRect(x: span.minX, y: H - h, width: span.width, height: h)
            if let idx = ids.firstIndex(of: selected), let all = tb.items, idx < all.count {
                if tb.selectedItem !== all[idx] { tb.selectedItem = all[idx] }
                if selected != selectedId, let kind = effects[selected] { playSymbolEffect(index: idx, count: all.count, kind: kind) }
            } else {
                tb.selectedItem = nil
            }
            selectedId = selected
            return
        }
        frame = rect
        let r = rect.height / 2
        effectView.frame = bounds
        effectView.layer.cornerRadius = r
        effectView.layer.cornerCurve = .continuous
        effectView.clipsToBounds = true
        layer.shadowPath = UIBezierPath(roundedRect: bounds, cornerRadius: r).cgPath
        if sig != signature { signature = sig; rebuild(items) }
        stack.frame = effectView.contentView.bounds.insetBy(dx: 5, dy: 0)
        stack.layoutIfNeeded()
        select(selected, animated: !selectedId.isEmpty && selectedId != selected)
    }

    /// Only the system tab bar itself takes touches; the rest of this full-screen host passes them to the web view.
    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        let v = super.hitTest(point, with: event)
        if systemBar != nil, v === self { return nil }
        return v
    }

    func tabBar(_ tabBar: UITabBar, didSelect item: UITabBarItem) {
        guard item.tag >= 0, item.tag < ids.count else { return }
        if effects.isEmpty { UISelectionFeedbackGenerator().selectionChanged() } // the Story Builder plays its own haptic
        onTap?(ids[item.tag])
    }

    /// Plays an SF Symbol effect on the chosen tab's icon. The system tab bar has no public API for its item views,
    /// so the symbol image views are found by position (icons sorted left to right, one column per tab).
    private func playSymbolEffect(index idx: Int, count n: Int, kind: String) {
        guard #available(iOS 18.0, *), let tb = systemBar, n > 0 else { return }
        if UIAccessibility.isReduceMotionEnabled { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.06) {
            var views: [(UIImageView, CGFloat)] = []
            func walk(_ v: UIView) {
                for sub in v.subviews {
                    if let iv = sub as? UIImageView, iv.image?.isSymbolImage == true, !iv.isHidden, iv.bounds.width > 4 {
                        views.append((iv, iv.convert(CGPoint(x: iv.bounds.midX, y: iv.bounds.midY), to: tb).x))
                    }
                    walk(sub)
                }
            }
            walk(tb)
            // group icons into columns (the glass lens can hold a copy of the selected icon at the same x)
            var cols: [CGFloat] = []
            for x in views.map({ $0.1 }).sorted() where cols.last.map({ x - $0 > 12 }) ?? true { cols.append(x) }
            let target: CGFloat
            if cols.count == n { target = cols[idx] } else { target = tb.bounds.width / CGFloat(n) * (CGFloat(idx) + 0.5) }
            let tol: CGFloat = cols.count == n ? 12 : tb.bounds.width / CGFloat(n) / 2
            for (iv, x) in views where abs(x - target) <= tol {
                iv.removeAllSymbolEffects(animated: false)
                switch kind {
                case "wiggle": iv.addSymbolEffect(.wiggle, options: .nonRepeating)
                case "layers": iv.addSymbolEffect(.bounce.byLayer, options: .nonRepeating)
                default: iv.addSymbolEffect(.bounce, options: .nonRepeating)
                }
            }
        }
    }

    private func rebuild(_ items: [(String, String, String)]) {
        buttons.forEach { $0.removeFromSuperview() }
        buttons = []
        ids = items.map { $0.0 }
        for it in items {
            var cfg = UIButton.Configuration.plain()
            cfg.image = UIImage(systemName: it.2, withConfiguration: UIImage.SymbolConfiguration(pointSize: 18, weight: .medium))
            cfg.imagePlacement = .top
            cfg.imagePadding = 3
            cfg.title = it.1
            cfg.titleTextAttributesTransformer = UIConfigurationTextAttributesTransformer { inc in
                var out = inc
                out.font = UIFont.systemFont(ofSize: 10, weight: .semibold)
                return out
            }
            cfg.contentInsets = NSDirectionalEdgeInsets(top: 4, leading: 0, bottom: 2, trailing: 0)
            let b = UIButton(configuration: cfg)
            b.accessibilityLabel = it.1
            let id = it.0
            b.addAction(UIAction { [weak self] _ in
                UISelectionFeedbackGenerator().selectionChanged()
                self?.onTap?(id)
            }, for: .touchUpInside)
            stack.addArrangedSubview(b)
            buttons.append(b)
        }
        selectedId = ""
    }

    private func select(_ id: String, animated: Bool) {
        selectedId = id
        for (i, b) in buttons.enumerated() {
            b.tintColor = ids[i] == id ? accent : UIColor.white.withAlphaComponent(0.92)
        }
        guard let idx = ids.firstIndex(of: id), idx < buttons.count else {
            UIView.animate(withDuration: 0.2) { self.lens.alpha = 0 }
            return
        }
        let b = buttons[idx]
        let f = stack.convert(b.frame, to: effectView.contentView).insetBy(dx: 1, dy: 5)
        let apply = {
            self.lens.frame = f
            self.lens.layer.cornerRadius = f.height / 2
            self.lens.alpha = 1
        }
        if animated && lens.alpha > 0 {
            UIView.animate(withDuration: 0.45, delay: 0, usingSpringWithDamping: 0.72, initialSpringVelocity: 0.4, options: [.beginFromCurrentState, .allowUserInteraction], animations: apply)
        } else {
            apply()
        }
    }
}


// MARK: - Studio Typo: cut a person out of a photo, on the device (Apple Vision, iOS 17+). Returns a grey mask PNG.
extension MainViewController {
    func handleCutout(_ body: [String: Any]) {
        let id = ((body["id"] as? String) ?? "").replacingOccurrences(of: "'", with: "")
        guard let b64 = body["data"] as? String, let data = Data(base64Encoded: b64),
              let image = UIImage(data: data), let cg = image.cgImage else { cutDone(id, nil); return }
        if #available(iOS 17.0, *) {
            DispatchQueue.global(qos: .userInitiated).async { self.runCutout(id, cg) }
        } else {
            cutDone(id, nil)
        }
    }

    @available(iOS 17.0, *)
    private func runCutout(_ id: String, _ cg: CGImage) {
        let request = VNGenerateForegroundInstanceMaskRequest()
        let handler = VNImageRequestHandler(cgImage: cg, orientation: .up, options: [:])
        do {
            try handler.perform([request])
            guard let result = request.results?.first, !result.allInstances.isEmpty else { cutDone(id, nil); return }
            let buffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
            let mask = CIImage(cvPixelBuffer: buffer)
            guard let out = CIContext().createCGImage(mask, from: mask.extent, format: .L8, colorSpace: CGColorSpaceCreateDeviceGray()),
                  let png = UIImage(cgImage: out).pngData() else { cutDone(id, nil); return }
            cutDone(id, png.base64EncodedString())
        } catch {
            cutDone(id, nil)
        }
    }

    private func cutDone(_ id: String, _ base64: String?) {
        DispatchQueue.main.async {
            let arg = base64.map { "'data:image/png;base64,\($0)'" } ?? "null"
            self.webView?.evaluateJavaScript("window.__cutDone&&window.__cutDone('\(id)',\(arg))", completionHandler: nil)
        }
    }
}


// MARK: - Studio Typo: photo picker straight into the photo library (no "Photo Library / Take Photo / Choose File" menu)
extension MainViewController: PHPickerViewControllerDelegate {
    // 2.1: limit > 1 = pick several photos at once (moving templates); they come back in the order they were picked
    func presentPhotoPicker(_ id: String, limit: Int = 1) {
        pickId = id.replacingOccurrences(of: "'", with: "")
        pickLimit = max(1, limit)
        var config = PHPickerConfiguration()
        config.filter = .images
        config.selectionLimit = pickLimit
        if pickLimit > 1, #available(iOS 15.0, *) { config.selection = .ordered }
        config.preferredAssetRepresentationMode = .current
        let picker = PHPickerViewController(configuration: config)
        picker.delegate = self
        present(picker, animated: true)
    }

    func picker(_ picker: PHPickerViewController, didFinishPicking results: [PHPickerResult]) {
        picker.dismiss(animated: true)
        let id = pickId
        if pickLimit > 1 { loadMany(results, id); return }
        guard let provider = results.first?.itemProvider, provider.canLoadObject(ofClass: UIImage.self) else {
            photoPicked(id, nil)
            return
        }
        provider.loadObject(ofClass: UIImage.self) { [weak self] object, _ in
            guard let self = self else { return }
            guard let image = object as? UIImage, image.size.width > 0, image.size.height > 0 else {
                self.photoPicked(id, nil)
                return
            }
            let maxSide: CGFloat = 2160
            let scale = min(1, maxSide / max(image.size.width, image.size.height))
            let size = CGSize(width: floor(image.size.width * scale), height: floor(image.size.height * scale))
            let format = UIGraphicsImageRendererFormat.default()
            format.scale = 1
            let resized = UIGraphicsImageRenderer(size: size, format: format).image { _ in
                image.draw(in: CGRect(origin: .zero, size: size))
            }
            self.photoPicked(id, resized.jpegData(compressionQuality: 0.9)?.base64EncodedString())
        }
    }

    private func loadMany(_ results: [PHPickerResult], _ id: String) {
        var out = [String?](repeating: nil, count: results.count)
        let lock = NSLock()
        let group = DispatchGroup()
        for (i, r) in results.enumerated() {
            let p = r.itemProvider
            guard p.canLoadObject(ofClass: UIImage.self) else { continue }
            group.enter()
            p.loadObject(ofClass: UIImage.self) { object, _ in
                defer { group.leave() }
                guard let image = object as? UIImage, image.size.width > 0, image.size.height > 0 else { return }
                let maxSide: CGFloat = 1800
                let scale = min(1, maxSide / max(image.size.width, image.size.height))
                let size = CGSize(width: floor(image.size.width * scale), height: floor(image.size.height * scale))
                let format = UIGraphicsImageRendererFormat.default()
                format.scale = 1
                let resized = UIGraphicsImageRenderer(size: size, format: format).image { _ in image.draw(in: CGRect(origin: .zero, size: size)) }
                let b64 = resized.jpegData(compressionQuality: 0.88)?.base64EncodedString()
                lock.lock(); out[i] = b64; lock.unlock()
            }
        }
        group.notify(queue: .main) {
            let list = out.compactMap { $0 }.map { "'data:image/jpeg;base64,\($0)'" }.joined(separator: ",")
            self.webView?.evaluateJavaScript("window.__photosPicked&&window.__photosPicked('\(id)',[\(list)])", completionHandler: nil)
        }
    }

    private func photoPicked(_ id: String, _ base64: String?) {
        DispatchQueue.main.async {
            let arg = base64.map { "'data:image/jpeg;base64,\($0)'" } ?? "null"
            self.webView?.evaluateJavaScript("window.__photoPicked&&window.__photoPicked('\(id)',\(arg))", completionHandler: nil)
        }
    }
}
