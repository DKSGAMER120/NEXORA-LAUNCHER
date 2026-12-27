package com.nexora.launcher

import android.app.Activity
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView

class MainActivity : Activity() {
    private val bg = Color.rgb(8, 11, 18)
    private val panel = Color.rgb(16, 23, 36)
    private val cyan = Color.rgb(103, 213, 255)
    private val muted = Color.rgb(158, 172, 192)
    private var selectedProfile = "ULTRA LOW"
    private lateinit var profileStatus: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = bg
        window.navigationBarColor = bg
        window.decorView.systemUiVisibility = 0

        val scroll = ScrollView(this).apply {
            setBackgroundColor(bg)
            isFillViewport = true
        }
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(22), dp(26), dp(22), dp(28))
        }
        scroll.addView(root)

        val brandRow = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
        }
        val logo = TextView(this).apply {
            text = "N"
            textSize = 27f
            typeface = Typeface.DEFAULT_BOLD
            setTextColor(bg)
            gravity = Gravity.CENTER
            background = rounded(cyan, 14)
        }
        brandRow.addView(logo, LinearLayout.LayoutParams(dp(48), dp(48)))
        val brandText = column()
        brandText.addView(text("NEXORA", 22f, Color.WHITE, true))
        brandText.addView(text("GAME LAUNCHER", 10f, cyan, true))
        val brandParams = LinearLayout.LayoutParams(0, -2, 1f).apply { marginStart = dp(13) }
        brandRow.addView(brandText, brandParams)
        root.addView(brandRow)

        root.addView(space(30))
        root.addView(text("ENTER THE NEXT REALM", 10f, cyan, true))
        root.addView(space(10))
        root.addView(text("YOUR GAME.\nYOUR REALM.", 34f, Color.WHITE, true))
        root.addView(space(8))
        root.addView(text("One launcher. Multiple editions. Built for performance.", 13f, muted, false))
        root.addView(space(26))

        root.addView(text("GAME SELECTION", 10f, cyan, true))
        root.addView(text("Choose your edition", 20f, Color.WHITE, true))
        root.addView(space(13))
        val java = actionCard("JAVA EDITION", "Minecraft Java • Android engine planned") {
            toast("Java engine is not connected in this preview.")
        }
        root.addView(java)
        root.addView(space(10))
        root.addView(actionCard("BEDROCK EDITION", "Windows edition integration") {
            toast("Bedrock integration is planned for Windows.")
        })
        root.addView(space(27))

        root.addView(text("PERFORMANCE ENGINE", 10f, cyan, true))
        root.addView(text("Choose your profile", 20f, Color.WHITE, true))
        root.addView(space(13))
        listOf(
            "ULTRA LOW" to "For low-memory devices",
            "BALANCED" to "Performance and visuals",
            "MAX FPS" to "Maximum compatible frame rate"
        ).forEach { (name, detail) ->
            root.addView(actionCard(name, detail) {
                selectedProfile = name
                profileStatus.text = "ACTIVE PROFILE: $selectedProfile"
                toast("$name selected")
            })
            root.addView(space(9))
        }

        root.addView(space(10))
        profileStatus = text("ACTIVE PROFILE: $selectedProfile", 12f, cyan, true)
        root.addView(profileStatus)
        root.addView(space(23))

        val launch = Button(this).apply {
            text = "GAME ENGINE NOT CONNECTED"
            isEnabled = false
            setTextColor(muted)
            background = rounded(Color.rgb(38, 51, 69), 12)
            textSize = 11f
        }
        root.addView(launch, LinearLayout.LayoutParams(-1, dp(52)))
        root.addView(space(22))
        root.addView(text("NEXORA v0.1.0 • DEVELOPMENT PREVIEW", 10f, muted, true))

        setContentView(scroll)
    }

    private fun actionCard(title: String, detail: String, onClick: () -> Unit): View {
        val box = column().apply {
            setPadding(dp(17), dp(15), dp(17), dp(15))
            background = rounded(panel, 14)
            isClickable = true
            isFocusable = true
            setOnClickListener { onClick() }
        }
        box.addView(text(title, 14f, Color.WHITE, true))
        box.addView(space(5))
        box.addView(text(detail, 11f, muted, false))
        return box
    }

    private fun column() = LinearLayout(this).apply {
        orientation = LinearLayout.VERTICAL
    }

    private fun text(value: String, size: Float, color: Int, bold: Boolean): TextView =
        TextView(this).apply {
            text = value
            textSize = size
            setTextColor(color)
            if (bold) typeface = Typeface.DEFAULT_BOLD
        }

    private fun space(height: Int) = View(this).apply {
        layoutParams = LinearLayout.LayoutParams(1, dp(height))
    }

    private fun rounded(color: Int, radius: Int) = GradientDrawable().apply {
        setColor(color)
        cornerRadius = dp(radius).toFloat()
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    private fun toast(message: String) {
        android.widget.Toast.makeText(this, message, android.widget.Toast.LENGTH_SHORT).show()
    }
}
