package app.athar.mobile.journal;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.OnConflictStrategy;
import androidx.room.Query;
import java.util.List;

@Dao
public interface JournalDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void upsert(JournalEntry e);

    @Query("SELECT * FROM journal_entries ORDER BY created_ms DESC LIMIT 500")
    List<JournalEntry> recent();

    @Query("UPDATE journal_entries SET text = :text, updated_ms = :updatedMs WHERE id = :id")
    int updateText(String id, String text, long updatedMs);

    @Query("DELETE FROM journal_entries WHERE id = :id")
    int delete(String id);
}
