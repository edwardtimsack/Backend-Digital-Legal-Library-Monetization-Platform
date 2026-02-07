import sqlite3 from "sqlite3";

const SQL3 = sqlite3.verbose();

const FatuboDB = new SQL3.Database(
  "./fatubo.db",
  sqlite3.OPEN_READWRITE,
  (err) => {
    if (err) {
      console.error("Error connecting to the database:", err.message);
    } else {
      console.log("Connected to the SQLite database.");
    }
  },
);

export default FatuboDB;
