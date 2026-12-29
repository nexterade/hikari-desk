package io.github.nexterade.hikariviewer;

import android.content.Context;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONObject;

/** A WebView that goes on believing it is on screen while music plays, so the next song can start. */
final class PlayerWebView extends WebView {
    private volatile boolean playing;

    PlayerWebView(Context context) {
        super(context);
        MediaService.keys = key -> evaluateJavascript(
                "window.hvMediaKey&&window.hvMediaKey(" + JSONObject.quote(key) + ")", null);
    }

    @Override
    protected void onWindowVisibilityChanged(int visibility) {
        super.onWindowVisibilityChanged(playing ? View.VISIBLE : visibility);
    }

    /** What the page may say about its player. */
    final class Bridge {
        @JavascriptInterface
        public void update(String title, boolean on) {
            post(() -> {
                playing = on;
                String name = title == null ? "" : title.substring(0, Math.min(title.length(), 200));
                MediaService.show(getContext().getApplicationContext(), name, on);
            });
        }

        @JavascriptInterface
        public void stop() {
            post(() -> {
                playing = false;
                MediaService.hide();
            });
        }
    }
}
