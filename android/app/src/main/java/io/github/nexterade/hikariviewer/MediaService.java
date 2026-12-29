package io.github.nexterade.hikariviewer;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

/**
 * Keeps the process awake while music plays. Without a foreground service Android freezes the app
 * soon after it leaves the screen, and with it the local server that feeds the player.
 * The page does the playing; this only holds the notification and passes its buttons back.
 * Everything here runs on the main thread.
 */
public class MediaService extends Service {
    interface Keys {
        void press(String key);
    }

    private static final String CHANNEL = "music";
    private static final int ID = 7;

    static Keys keys;
    private static MediaService live;
    private static String title = "";
    private static boolean playing;
    private static boolean wanted;

    private MediaSession session;
    private PowerManager.WakeLock awake;

    static void show(Context context, String name, boolean on) {
        title = name;
        playing = on;
        wanted = true;
        if (live != null) {
            live.refresh();
        } else if (on) {
            Intent intent = new Intent(context, MediaService.class);
            try {
                if (Build.VERSION.SDK_INT >= 26) context.startForegroundService(intent);
                else context.startService(intent);
            } catch (IllegalStateException ignored) {
                // Android refuses to start it from the background; the next tap in the app will
            }
        }
    }

    static void hide() {
        wanted = false;
        // if it is still starting, onStartCommand sees this and stops after going foreground
        if (live != null) live.stopSelf();
    }

    @Override
    public void onCreate() {
        super.onCreate();
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel = new NotificationChannel(CHANNEL, "Music", NotificationManager.IMPORTANCE_LOW);
            getSystemService(NotificationManager.class).createNotificationChannel(channel);
        }
        session = new MediaSession(this, "HikariDesk");
        session.setCallback(new MediaSession.Callback() {
            @Override
            public void onPlay() {
                press("play");
            }

            @Override
            public void onPause() {
                press("pause");
            }

            @Override
            public void onSkipToNext() {
                press("next");
            }

            @Override
            public void onSkipToPrevious() {
                press("prev");
            }

            @Override
            public void onStop() {
                press("stop");
            }
        });
        session.setActive(true);
        PowerManager power = (PowerManager) getSystemService(POWER_SERVICE);
        awake = power.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "HikariDesk:music");
        awake.setReferenceCounted(false);
        live = this;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        refresh();
        String key = intent == null ? null : intent.getAction();
        if (key != null) press(key);
        if (!wanted) stopSelf();
        return START_NOT_STICKY;
    }

    private void press(String key) {
        if (keys != null) keys.press(key);
        if ("stop".equals(key)) hide();
    }

    @SuppressWarnings("deprecation")
    private void refresh() {
        session.setMetadata(new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, "HIKARI ./DESK")
                .build());
        session.setPlaybackState(new PlaybackState.Builder()
                .setActions(PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE
                        | PlaybackState.ACTION_SKIP_TO_NEXT | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                        | PlaybackState.ACTION_STOP)
                .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                        PlaybackState.PLAYBACK_POSITION_UNKNOWN, playing ? 1f : 0f)
                .build());

        Notification.Builder builder = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, CHANNEL) : new Notification.Builder(this);
        PendingIntent open = PendingIntent.getActivity(this, 0,
                new Intent(this, MainActivity.class).setAction(Intent.ACTION_MAIN), PendingIntent.FLAG_IMMUTABLE);
        builder.setSmallIcon(android.R.drawable.ic_media_play)
                .setContentTitle(title)
                .setContentText("HIKARI ./DESK")
                .setContentIntent(open)
                .setOngoing(playing)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .addAction(button(android.R.drawable.ic_media_previous, "Previous", "prev"))
                .addAction(playing
                        ? button(android.R.drawable.ic_media_pause, "Pause", "pause")
                        : button(android.R.drawable.ic_media_play, "Play", "play"))
                .addAction(button(android.R.drawable.ic_media_next, "Next", "next"))
                .addAction(button(android.R.drawable.ic_menu_close_clear_cancel, "Stop", "stop"))
                .setStyle(new Notification.MediaStyle()
                        .setMediaSession(session.getSessionToken())
                        .setShowActionsInCompactView(0, 1, 2));
        if (Build.VERSION.SDK_INT >= 29) {
            startForeground(ID, builder.build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(ID, builder.build());
        }

        if (playing) awake.acquire(3 * 60 * 60 * 1000L);
        else if (awake.isHeld()) awake.release();
    }

    @SuppressWarnings("deprecation")
    private Notification.Action button(int icon, String label, String key) {
        PendingIntent press = PendingIntent.getService(this, key.hashCode(),
                new Intent(this, MediaService.class).setAction(key), PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Action.Builder(icon, label, press).build();
    }

    @Override
    public void onTaskRemoved(Intent root) {
        hide();
    }

    @Override
    public void onDestroy() {
        live = null;
        if (awake.isHeld()) awake.release();
        session.release();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
