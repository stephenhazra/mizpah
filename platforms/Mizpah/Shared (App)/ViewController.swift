#if os(iOS)
import UIKit
import WebKit

class ViewController: UIViewController, WKNavigationDelegate {

    @IBOutlet var webView: WKWebView!

    override func viewDidLoad() {
        super.viewDidLoad()
        webView.navigationDelegate = self
        webView.scrollView.isScrollEnabled = false
        webView.loadFileURL(Bundle.main.url(forResource: "Main", withExtension: "html")!, allowingReadAccessTo: Bundle.main.resourceURL!)
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        webView.evaluateJavaScript("show('ios')")
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if navigationAction.navigationType == .linkActivated, let url = navigationAction.request.url {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
        } else {
            decisionHandler(.allow)
        }
    }

}
#elseif os(macOS)
import Cocoa
import SafariServices

let extensionBundleIdentifier = "io.github.stephenhazra.mizpah.Extension"
let privacyPolicyURL = URL(string: "https://stephenhazra.github.io/mizpah/privacy-policy.html")!

final class Card: NSView {

    override var wantsUpdateLayer: Bool { true }

    override func updateLayer() {
        layer?.cornerRadius = 10
        layer?.backgroundColor = NSColor.quaternaryLabelColor.cgColor
    }

}

class ViewController: NSViewController {

    private let width: CGFloat = 400
    private let status = NSTextField(wrappingLabelWithString: "")
    private let dot = NSTextField(labelWithString: "●")

    override func viewDidLoad() {
        super.viewDidLoad()

        let icon = NSImageView(image: NSApp.applicationIconImage)
        icon.setAccessibilityElement(false)
        icon.widthAnchor.constraint(equalToConstant: 96).isActive = true
        icon.heightAnchor.constraint(equalToConstant: 96).isActive = true

        let title = NSTextField(labelWithString: "Mizpah Ad Blocker")
        title.font = .systemFont(ofSize: 22, weight: .bold)

        let lead = text("Blocks ads, trackers, pop-ups, cookie banners and sites you choose in Safari. It collects no data.")
        lead.alignment = .center
        lead.preferredMaxLayoutWidth = width
        lead.textColor = .secondaryLabelColor

        status.font = .systemFont(ofSize: NSFont.systemFontSize, weight: .semibold)
        status.preferredMaxLayoutWidth = width - 20
        dot.isHidden = true
        dot.setAccessibilityElement(false)
        let statusRow = NSStackView(views: [dot, status])
        statusRow.spacing = 6
        statusRow.alignment = .firstBaseline

        let steps = NSStackView(views: [
            step(1, "Click Open Safari Settings… below, or in Safari choose Safari › Settings › Extensions."),
            step(2, "Tick Mizpah Ad Blocker in the list."),
            step(3, "Click Edit Websites… and set Other Websites to Allow."),
        ])
        steps.orientation = .vertical
        steps.alignment = .leading
        steps.spacing = 6
        steps.translatesAutoresizingMaskIntoConstraints = false
        let box = Card()
        box.wantsLayer = true
        box.addSubview(steps)
        NSLayoutConstraint.activate([
            box.widthAnchor.constraint(equalToConstant: width),
            steps.topAnchor.constraint(equalTo: box.topAnchor, constant: 12),
            steps.bottomAnchor.constraint(equalTo: box.bottomAnchor, constant: -12),
            steps.leadingAnchor.constraint(equalTo: box.leadingAnchor, constant: 14),
            steps.trailingAnchor.constraint(lessThanOrEqualTo: box.trailingAnchor, constant: -14),
        ])

        let open = NSButton(title: "Open Safari Settings…", target: self, action: #selector(openPreferences))
        open.keyEquivalent = "\r"
        open.controlSize = .large

        let policy = NSButton(title: "Privacy policy", target: self, action: #selector(openPolicy))
        policy.isBordered = false
        policy.contentTintColor = .linkColor

        let stack = NSStackView(views: [icon, title, lead, statusRow, box, open, policy])
        stack.orientation = .vertical
        stack.alignment = .centerX
        stack.spacing = 12
        stack.edgeInsets = NSEdgeInsets(top: 24, left: 28, bottom: 20, right: 28)
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.subviews.forEach { $0.removeFromSuperview() }
        view.addSubview(stack)
        NSLayoutConstraint.activate([
            stack.topAnchor.constraint(equalTo: view.topAnchor),
            stack.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            stack.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            stack.widthAnchor.constraint(equalToConstant: width + 56),
        ])

        show(enabled: nil)
        view.layoutSubtreeIfNeeded()
        preferredContentSize = stack.fittingSize
        NotificationCenter.default.addObserver(self, selector: #selector(refresh), name: NSApplication.didBecomeActiveNotification, object: nil)
        refresh()
    }

    override func viewDidAppear() {
        super.viewDidAppear()
        view.window?.center()
    }

    private func text(_ string: String) -> NSTextField {
        let field = NSTextField(wrappingLabelWithString: string)
        field.isSelectable = false
        field.preferredMaxLayoutWidth = width - 28
        return field
    }

    private func step(_ number: Int, _ string: String) -> NSStackView {
        let body = text(string)
        body.preferredMaxLayoutWidth = width - 52
        let row = NSStackView(views: [NSTextField(labelWithString: "\(number)."), body])
        row.spacing = 8
        row.alignment = .firstBaseline
        row.setAccessibilityElement(true)
        row.setAccessibilityRole(.staticText)
        row.setAccessibilityLabel("\(number). \(string)")
        return row
    }

    private func show(enabled: Bool?, message: String? = nil) {
        dot.isHidden = enabled == nil
        dot.textColor = enabled == true ? .systemGreen : .systemRed
        if let message = message {
            status.stringValue = message
        } else if enabled == true {
            status.stringValue = "Mizpah is on in Safari."
        } else if enabled == false {
            status.stringValue = "Mizpah is off. Turn it on in Safari Settings."
        } else {
            status.stringValue = "Turn on Mizpah in Safari Settings."
        }
    }

    @objc private func refresh() {
        SFSafariExtensionManager.getStateOfSafariExtension(withIdentifier: extensionBundleIdentifier) { state, error in
            let enabled = error == nil ? state?.isEnabled : nil
            DispatchQueue.main.async {
                self.show(enabled: enabled)
            }
        }
    }

    @objc private func openPreferences() {
        SFSafariApplication.showPreferencesForExtension(withIdentifier: extensionBundleIdentifier) { error in
            guard error != nil else { return }
            DispatchQueue.main.async {
                if let safari = NSWorkspace.shared.urlForApplication(withBundleIdentifier: "com.apple.Safari") {
                    NSWorkspace.shared.openApplication(at: safari, configuration: NSWorkspace.OpenConfiguration())
                }
                self.show(enabled: nil, message: "In Safari, choose Safari › Settings › Extensions and tick Mizpah Ad Blocker.")
            }
        }
    }

    @objc private func openPolicy() {
        NSWorkspace.shared.open(privacyPolicyURL)
    }

}
#endif
