package dev.pandatext.examples.pandatextandroid

import android.os.Bundle
import android.print.PrintManager
import android.view.Gravity
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.widget.Button
import android.widget.LinearLayout
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import dev.pandatext.PandaTextInsets
import dev.pandatext.PandaTextView

class MainActivity : AppCompatActivity() {
    private lateinit var textView: PandaTextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val app = application as ExampleApplication
        textView = PandaTextView(this)
        textView.fontCollection = app.fonts
        textView.pixelSize = sampleFontSize
        textView.markerGap = sampleMarkerGap
        textView.objectProvider = app.images
        textView.isVerticallyResizable = false
        val inset = 24 * resources.displayMetrics.density
        textView.textContainerInset = PandaTextInsets(leading = inset, top = inset, trailing = inset, bottom = inset)
        show(makeSample())

        val printButton = Button(this)
        printButton.text = "Print"
        printButton.setOnClickListener { printDocument() }

        val buttons = LinearLayout(this)
        buttons.gravity = Gravity.END
        buttons.addView(printButton)

        val page = LinearLayout(this)
        page.orientation = LinearLayout.VERTICAL
        page.addView(buttons, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT))
        page.addView(textView, LinearLayout.LayoutParams(MATCH_PARENT, 0, 1f))
        ViewCompat.setOnApplyWindowInsetsListener(page) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            insets
        }
        setContentView(page)
    }

    private fun printDocument() {
        val printManager = getSystemService(PrintManager::class.java)
        printManager.print("PandaText", textView.createPrintDocumentAdapter("PandaText"), null)
    }

    private fun show(sample: Sample) {
        textView.styleRuns = sample.runs
        textView.lists = sample.lists
        textView.listMarkers = sample.markers
        textView.text = sample.text
        textView.document.setInlineObjects(sample.inlineObjects)
        textView.document.setFloatingObjects(sample.floatingObjects)
        textView.document.clearHistory()
    }
}
