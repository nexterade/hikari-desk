package io.github.nexterade.hikariviewer;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONObject;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/**
 * Downloads a release APK and hands it to the system installer.
 *
 * <p>Every frame of the page can reach this object, so it takes nothing on trust: only an APK from
 * the official releases is fetched, the system asks the user before installing, and Android refuses
 * a package that is not signed with the same key as this one.
 */
final class Updater {
    private static final String OFFICIAL = "https://github.com/nexterade/hikari-desk/releases/download/";
    private static final long LIMIT = 200L * 1024 * 1024;

    private final Activity activity;
    private final WebView web;
    private volatile boolean busy;

    Updater(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    @JavascriptInterface
    public void install(String url) {
        if (url == null || !url.startsWith(OFFICIAL) || !url.endsWith(".apk") || url.contains("..")) {
            say("This is not an official release file.");
            return;
        }
        if (Build.VERSION.SDK_INT >= 26 && !activity.getPackageManager().canRequestPackageInstalls()) {
            say("Allow HikariDesk to install apps, then tap the button again.");
            activity.startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + activity.getPackageName())));
            return;
        }
        if (busy) return;
        busy = true;
        new Thread(() -> download(url), "hikari-update").start();
    }

    private void download(String url) {
        PackageInstaller installer = activity.getPackageManager().getPackageInstaller();
        int id = -1;
        try {
            HttpURLConnection link = (HttpURLConnection) new URL(url).openConnection();
            link.setConnectTimeout(20000);
            link.setReadTimeout(30000);
            if (link.getResponseCode() != 200) throw new IOException("HTTP " + link.getResponseCode());

            PackageInstaller.SessionParams params =
                    new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
            params.setAppPackageName(activity.getPackageName());
            id = installer.createSession(params);
            try (PackageInstaller.Session session = installer.openSession(id)) {
                try (InputStream in = link.getInputStream();
                     OutputStream out = session.openWrite("update.apk", 0, -1)) {
                    byte[] buffer = new byte[65536];
                    long done = 0;
                    long total = link.getContentLengthLong();
                    long shown = -1;
                    for (int n; (n = in.read(buffer)) > 0; ) {
                        done += n;
                        if (done > LIMIT) throw new IOException("The file is too large");
                        out.write(buffer, 0, n);
                        // one report per percent, or per half megabyte when the size is unknown
                        long step = total > 0 ? done * 100 / total : done >> 19;
                        if (step != shown) {
                            shown = step;
                            progress(done, total);
                        }
                    }
                    session.fsync(out);
                }
                int flags = PendingIntent.FLAG_UPDATE_CURRENT
                        | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
                PendingIntent result = PendingIntent.getBroadcast(activity, id,
                        new Intent(activity, UpdateReceiver.class), flags);
                say("Waiting for your confirmation…");
                session.commit(result.getIntentSender());
            }
        } catch (IOException | SecurityException e) {
            if (id >= 0) {
                try {
                    installer.abandonSession(id);
                } catch (SecurityException ignored) {
                    // already gone
                }
            }
            say("Update failed: " + e.getMessage());
        } finally {
            busy = false;
        }
    }

    private void progress(long done, long total) {
        activity.runOnUiThread(() -> web.evaluateJavascript(
                "window.hvUpdateProgress&&window.hvUpdateProgress(" + done + "," + total + ")", null));
    }

    private void say(String text) {
        activity.runOnUiThread(() -> web.evaluateJavascript(
                "window.hvUpdateStatus&&window.hvUpdateStatus(" + JSONObject.quote(text) + ")", null));
    }
}
