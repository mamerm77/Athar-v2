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
    }
}
