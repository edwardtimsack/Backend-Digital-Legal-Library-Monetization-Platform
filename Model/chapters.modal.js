const CreateChapter = `CREATE TABLE IF NOT EXISTS chapters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER,
    title TEXT,
    content TEXT,
    order_number INTEGER
)`;

const insertChapter = `INSERT INTO chapters (book_id, title, content, order_number) VALUES (?, ?, ?, ?)`;

const selectChapters = `SELECT * FROM chapters`;

const selectChapterById = `SELECT * FROM chapters WHERE id = ?`;

const updateChapter = `UPDATE chapters SET book_id = ?, title = ?, content = ?, order_number = ? WHERE id = ?`;

const deleteChapter = `DELETE FROM chapters WHERE id = ?`;

export { CreateChapter, insertChapter, selectChapters, selectChapterById, updateChapter, deleteChapter };
