package ua.smak.tyzhden;

import android.os.Bundle;
import android.view.View;
import android.webkit.WebView;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.WebViewListener;

public class MainActivity extends BridgeActivity {
    // The page falls back to env(safe-area-inset-*) when it runs in a browser.
    // Inside the app the native padding below already keeps it clear of the
    // bars, so these variables are set to 0 to avoid counting the insets twice.
    private static final String LOCK_INSETS_JS =
            "document.documentElement.style.setProperty('--smak-inset-top','0px');"
            + "document.documentElement.style.setProperty('--smak-inset-bottom','0px');";

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Android 15 (targetSdk 35) draws edge-to-edge. Keep the WebView below
        // the status and navigation bars so the top buttons stay tappable.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat controller =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        controller.setAppearanceLightStatusBars(true);
        controller.setAppearanceLightNavigationBars(true);

        View content = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(content, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars()
                            | WindowInsetsCompat.Type.displayCutout()
                            | WindowInsetsCompat.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            lockWebViewInsets();
            return windowInsets;
        });
        ViewCompat.requestApplyInsets(content);

        if (getBridge() != null) {
            getBridge().addWebViewListener(new WebViewListener() {
                @Override
                public void onPageLoaded(WebView webView) {
                    lockWebViewInsets();
                }
            });
            lockWebViewInsets();
        }
    }

    private void lockWebViewInsets() {
        if (getBridge() == null) return;
        final WebView webView = getBridge().getWebView();
        if (webView == null) return;
        webView.post(() -> webView.evaluateJavascript(LOCK_INSETS_JS, null));
    }
}
