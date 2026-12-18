package app.athar.mobile.journal;

import android.content.Context;
import androidx.room.Database;
import androidx.room.Room;
import androidx.room.RoomDatabase;

@Database(entities = {JournalEntry.class}, version = 1, exportSchema = false)
public abstract class JournalDb extends RoomDatabase {
    public abstract JournalDao dao();
    private static volatile JournalDb INSTANCE;

    public static JournalDb get(Context ctx) {
        if (INSTANCE == null) {
            synchronized (JournalDb.class) {
                if (INSTANCE == null) {
                    INSTANCE = Room.databaseBuilder(ctx.getApplicationContext(), JournalDb.class, "athar_journal.db").build();
                }
            }
        }
        return INSTANCE;
    }
}
