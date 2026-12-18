package app.athar.mobile.journal;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/** Bridges the web journal to the Room database. All database work runs off the main thread. */
@CapacitorPlugin(name = "AtharJournal")
public class AtharJournalPlugin extends Plugin {
    private final ExecutorService io = Executors.newSingleThreadExecutor();

    private JournalDao dao() { return JournalDb.get(getContext()).dao(); }

    @PluginMethod
    public void add(PluginCall call) {
        String id = call.getString("id"), text = call.getString("text");
        if (id == null || text == null) { call.reject("id and text are required"); return; }
        JournalEntry e = new JournalEntry();
        e.id = id;
        e.text = text.length() > 280 ? text.substring(0, 280) : text;
        e.createdAt = call.getString("created_at", "");
        e.createdMs = call.getLong("created_ms", System.currentTimeMillis());
        e.updatedMs = call.getLong("updated_ms", e.createdMs);
        e.sessionId = call.getString("session_id");
        e.count = call.getInt("count", 0);
        e.day = call.getString("day", "");
        io.execute(() -> {
            try { dao().upsert(e); call.resolve(); } catch (Exception ex) { call.reject(ex.getMessage()); }
        });
    }

    @PluginMethod
    public void list(PluginCall call) {
        io.execute(() -> {
            try {
                List<JournalEntry> rows = dao().recent();
                JSArray arr = new JSArray();
                for (JournalEntry e : rows) {
                    JSObject o = new JSObject();
                    o.put("id", e.id); o.put("text", e.text); o.put("created_at", e.createdAt);
                    o.put("created_ms", e.createdMs); o.put("updated_ms", e.updatedMs);
                    o.put("session_id", e.sessionId); o.put("count", e.count); o.put("day", e.day);
                    arr.put(o);
                }
                JSObject ret = new JSObject(); ret.put("entries", arr); call.resolve(ret);
            } catch (Exception ex) { call.reject(ex.getMessage()); }
        });
    }

    @PluginMethod
    public void update(PluginCall call) {
        String id = call.getString("id"), text = call.getString("text");
        if (id == null || text == null) { call.reject("id and text are required"); return; }
        long ts = call.getLong("updated_ms", System.currentTimeMillis());
        io.execute(() -> {
            try { dao().updateText(id, text.length() > 280 ? text.substring(0, 280) : text, ts); call.resolve(); }
            catch (Exception ex) { call.reject(ex.getMessage()); }
        });
    }

    @PluginMethod
    public void remove(PluginCall call) {
        String id = call.getString("id");
        if (id == null) { call.reject("id is required"); return; }
        io.execute(() -> {
            try { dao().delete(id); call.resolve(); } catch (Exception ex) { call.reject(ex.getMessage()); }
        });
    }
}
