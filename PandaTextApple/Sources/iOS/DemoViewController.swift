#if os(iOS)
import UIKit
import PandaTextView

final class DemoViewController: UIViewController {
    private let textView = PandaTextView(frame: .zero, fontCollection: fontCollection, pixelSize: sampleFontSize)
    private let images = SampleImages()
    private let toolbar: FormattingToolbar

    init() {
        toolbar = FormattingToolbar(textView: textView)
        super.init(nibName: nil, bundle: nil)
    }

    required init?(coder: NSCoder) { fatalError() }

    override func viewDidLoad() {
        super.viewDidLoad()
        title = "PandaText"
        view.backgroundColor = .systemBackground
        navigationItem.rightBarButtonItems = [
            UIBarButtonItem(title: "Print", style: .plain, target: self, action: #selector(printDocument(_:))),
        ]

        textView.markerGap = sampleMarkerGap
        textView.objectProvider = images
        textView.show(makeSample())

        toolbar.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(toolbar)
        textView.isVerticallyResizable = false
        textView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(textView)
        NSLayoutConstraint.activate([
            toolbar.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor),
            toolbar.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor),
            toolbar.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor),
            toolbar.heightAnchor.constraint(equalToConstant: 44),
            textView.topAnchor.constraint(equalTo: toolbar.bottomAnchor),
            textView.bottomAnchor.constraint(equalTo: view.keyboardLayoutGuide.topAnchor),
            textView.leadingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.leadingAnchor),
            textView.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor),
        ])
    }

    @objc private func printDocument(_ sender: UIBarButtonItem) {
        let printController = UIPrintInteractionController.shared
        printController.printFormatter = textView.printFormatter()
        printController.present(from: sender, animated: true)
    }
}
#endif
