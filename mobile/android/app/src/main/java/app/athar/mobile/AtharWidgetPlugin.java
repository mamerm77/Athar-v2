package app.athar.mobile;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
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
}
