#if os(iOS)
import UIKit
import PandaTextView

final class FormattingToolbar: UIStackView {
    private weak var textView: PandaTextView?

    init(textView: PandaTextView) {
        self.textView = textView
        super.init(frame: .zero)
        axis = .horizontal
        alignment = .center
        spacing = 10
        isLayoutMarginsRelativeArrangement = true
        layoutMargins = UIEdgeInsets(top: 4, left: 8, bottom: 4, right: 8)
        backgroundColor = .secondarySystemBackground

        let groups = [
            [
                button("arrow.uturn.backward") { $0.undoManager?.undo() },
                button("arrow.uturn.forward") { $0.undoManager?.redo() },
            ],
            [
                button("bold") { $0.toggleBold() },
                button("italic") { $0.toggleItalic() },
                button("underline") { $0.toggleUnderline() },
                button("strikethrough") { $0.toggleStrikethrough() },
            ],
            [
                button("list.bullet") { $0.toggleList(PandaTextListLevel(style: .disc)) },
                button("list.number") { $0.toggleList(PandaTextListLevel(style: .decimal, suffix: ".")) },
            ],
            [
                button("text.alignleft") { $0.align(.left) },
                button("text.aligncenter") { $0.align(.center) },
                button("text.alignright") { $0.align(.right) },
                button("text.justify") { $0.justified = true },
            ],
        ]
        for group in groups {
            let row = UIStackView(arrangedSubviews: group)
            row.alignment = .center
            row.spacing = 2
            addArrangedSubview(row)
        }
    }

    required init(coder: NSCoder) { fatalError() }

    private func button(_ symbol: String, action: @escaping (PandaTextView) -> Void) -> UIButton {
        let button = UIButton(type: .system)
        let config = UIImage.SymbolConfiguration(pointSize: 15, weight: .regular)
        button.setImage(UIImage(systemName: symbol, withConfiguration: config), for: .normal)
        button.addAction(UIAction { [weak self] _ in
            if let textView = self?.textView {
                action(textView)
            }
        }, for: .touchUpInside)
        NSLayoutConstraint.activate([
            button.widthAnchor.constraint(equalToConstant: 26),
            button.heightAnchor.constraint(equalToConstant: 26),
        ])
        return button
    }
}

private extension PandaTextView {
    func toggleList(_ level: PandaTextListLevel) {
        var markers = document.markers
        if markers.isEmpty {
            markers = Array(repeating: PandaTextListMarker(text: ""), count: document.blockCount)
        }
        let block = document.blockAt(textSelection.location)
        let sameLists = document.lists.filter { $0.levels[0].style == level.style }
        func sameList(at block: Int) -> PandaTextList? {
            guard markers.indices.contains(block) else { return nil }
            return sameLists.first { $0.id == markers[block].list }
        }
        if sameList(at: block) != nil {
            markers[block] = PandaTextListMarker()
            setListMarkers(markers, actionName: "List")
        } else {
            let list = sameList(at: block - 1) ?? sameList(at: block + 1) ?? PandaTextList(id: UUID(), levels: [level])
            markers[block] = PandaTextListMarker(list: list.id)
            setListMarkers(markers, lists: [list], actionName: "List")
        }
    }

    func align(_ alignment: PandaTextAlignment) {
        self.alignment = alignment
        justified = false
    }
}
#endif
