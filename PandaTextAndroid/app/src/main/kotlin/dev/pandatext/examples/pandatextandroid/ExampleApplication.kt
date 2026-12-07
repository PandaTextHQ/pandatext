package dev.pandatext.examples.pandatextandroid

import android.app.Application

class ExampleApplication : Application() {
    val fonts by lazy { fontCollection(assets) }
    val images by lazy { SampleImages(assets) }
}
