package app.athar.mobile.journal;

import androidx.annotation.NonNull;
import androidx.room.ColumnInfo;
import androidx.room.Entity;
import androidx.room.Index;
import androidx.room.PrimaryKey;

/** One reflection written after an istighfar session. Times are epoch milliseconds plus the ISO string. */
@Entity(tableName = "journal_entries", indices = {@Index("created_ms"), @Index("day")})
public class JournalEntry {
    @PrimaryKey @NonNull public String id = "";
    @NonNull public String text = "";
    @ColumnInfo(name = "created_at") @NonNull public String createdAt = "";
    @ColumnInfo(name = "created_ms") public long createdMs;
    @ColumnInfo(name = "updated_ms") public long updatedMs;
    @ColumnInfo(name = "session_id") public String sessionId;
    public int count;
    @NonNull public String day = "";
}
