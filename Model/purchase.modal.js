const CreatePurchase = `CREATE TABLE IF NOT EXISTS purchases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    book_id INTEGER,
    amount_paid INTEGER,
    payment_reference TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (book_id) REFERENCES books(id)
)`;

const insertPurchase = `INSERT INTO purchases (user_id, book_id, amount_paid, payment_reference) VALUES (?, ?, ?, ?)`;

const selectPurchases = `SELECT * FROM purchases`;

export { CreatePurchase, insertPurchase, selectPurchases };
