const CreateUser = `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const insertUser = `INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)`;

const selectUsers = `SELECT * FROM users`;

const selectUserById = `SELECT * FROM users WHERE id = ?`;

const selectUserByEmail = `SELECT * FROM users WHERE email = ?`;

export { CreateUser, insertUser, selectUsers, selectUserById, selectUserByEmail };
