package app.athar.mobile;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;
import app.athar.mobile.journal.AtharJournalPlugin;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(AtharWidgetPlugin.class);
        registerPlugin(AtharJournalPlugin.class);
        super.onCreate(savedInstanceState);
        // Recitation moves from ayah to ayah on its own; let the WebView start each file without a new tap.
        try { getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false); } catch (Exception ignored) {}
    }
}
