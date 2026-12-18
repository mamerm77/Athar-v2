package app.athar.mobile;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Receives today's figures from the web app and refreshes the home-screen widget. */
@CapacitorPlugin(name = "AtharWidget")
public class AtharWidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        Context ctx = getContext();
        ctx.getSharedPreferences(AtharWidget.PREFS, Context.MODE_PRIVATE).edit()
            .putInt("today", call.getInt("today", 0))
            .putInt("goal", call.getInt("goal", 0))
            .putString("title", call.getString("title", "ATHAR"))
            .putString("line", call.getString("line", ""))
            .putString("next", call.getString("next", ""))
            .putString("times", call.getString("times", "[]"))
            .putBoolean("rtl", Boolean.TRUE.equals(call.getBoolean("rtl", false)))
            .putString("city", call.getString("city", ""))
            .putString("hijri", call.getString("hijri", ""))
            .putInt("dhikr", call.getInt("dhikr", 0))
            .putInt("khatmah", call.getInt("khatmah", -1))
            .putInt("pages", call.getInt("pages", 0))
            .putInt("pageGoal", call.getInt("pageGoal", 0))
            .putString("ayah", call.getString("ayah", ""))
            .putString("ayahRef", call.getString("ayahRef", ""))
            .apply();
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, AtharWidget.class));
        AtharWidget.refresh(ctx);
        AtharAyahWidget.refresh(ctx);
        JSObject ret = new JSObject();
        ret.put("widgets", ids.length);
        call.resolve(ret);
    }

    /** Pinned next-prayer countdown in the notification shade and on the lock screen (opt-in from Settings). */
    @PluginMethod
    public void countdown(PluginCall call) {
        Context ctx = getContext();
        NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
        if (!Boolean.TRUE.equals(call.getBoolean("on", false))) { nm.cancel(4711); call.resolve(); return; }
        long at = call.getLong("at", 0L);
        if (at <= System.currentTimeMillis()) { nm.cancel(4711); call.resolve(); return; }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel("athar_countdown", "Next prayer countdown", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false); ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC); nm.createNotificationChannel(ch);
        }
        Intent open = ctx.getPackageManager().getLaunchIntentForPackage(ctx.getPackageName());
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(ctx, "athar_countdown") : new Notification.Builder(ctx);
        b.setSmallIcon(ctx.getApplicationInfo().icon).setContentTitle(call.getString("title", "ATHAR"))
         .setContentText(call.getString("text", "")).setOngoing(true).setOnlyAlertOnce(true).setShowWhen(true)
         .setWhen(at).setUsesChronometer(true).setContentIntent(pi).setVisibility(Notification.VISIBILITY_PUBLIC);
        if (Build.VERSION.SDK_INT >= 24) b.setChronometerCountDown(true);
        if (Build.VERSION.SDK_INT >= 26) b.setTimeoutAfter(at - System.currentTimeMillis() + 60000);
        nm.notify(4711, b.build());
        call.resolve();
    }
}
