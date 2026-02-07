const CreateSubscription = `CREATE TABLE IF NOT EXISTS subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    plan_name TEXT,
    start_daate date,
    end_date date,
    status TEXT
    )`;

const insertSubscription = `INSERT INTO subscriptions (user_id, plan_name, start_daate, end_date, status) VALUES (?, ?, ?, ?, ?)`;

const selectSubscriptions = `SELECT * FROM subscriptions`;

export { CreateSubscription, insertSubscription, selectSubscriptions };
