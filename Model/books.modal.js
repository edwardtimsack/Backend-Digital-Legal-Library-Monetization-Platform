const CreateBook = `CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    cover_image TEXT,
    price TEXT,
    is_free BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const insertBook = `INSERT INTO books (title, description, cover_image, price, is_free) VALUES (?, ?, ?, ?, ?)`;

const selectBooks = `SELECT * FROM books`;

const selectBookById = `SELECT * FROM books WHERE id = ?`;

const updateBook = `UPDATE books SET title = ?, description = ?, cover_image = ?, price = ?, is_free = ? WHERE id = ?`;

const deleteBook = `DELETE FROM books WHERE id = ?`;

export { CreateBook, insertBook, selectBooks, selectBookById, updateBook, deleteBook };
