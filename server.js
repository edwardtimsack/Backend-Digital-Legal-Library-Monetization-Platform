import express from "express";
import dotenv from "dotenv";
import { usersRouter } from "./Routes/users.route.js";
import { booksRouter } from "./Routes/books.route.js";
import { chaptersRouter } from "./Routes/chapters.route.js";
import { purchasesRouter } from "./Routes/purchase.route.js";
import {
  createNewUser,
  CreateUsersTable,
} from "./Controller/users.controller.js";
import {
  createNewBook,
  CreateBooksTable,
} from "./Controller/books.controller.js";

import {
  createNewChapter,
  CreateChaptersTable,
} from "./Controller/chapters.controller.js";

import {
  createNewPurchase,
  CreatePurchasesTable,
} from "./Controller/purchase.controller.js";

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json());

// USERS
app.use("/api/users", usersRouter);
CreateUsersTable;
app.get("/api", (req, res) => {
  res.send("Hello, World!");
});

app.get("/api/users", (req, res) => {
  res.json({ message: "Create new users" });
});

// BOOKS
app.use("/api/books", booksRouter);
CreateBooksTable;
app.get("/api/books", (req, res) => {
  res.json({ message: "List of books" });
});

//Chapters
app.use("/api/chapters", chaptersRouter);
CreateChaptersTable;
app.get("/api/chapters", (req, res) => {
  res.json({ message: "List of chapters" });
});

//Purchases
app.use("/api/purchases", purchasesRouter);
CreatePurchasesTable;
app.get("/api/purchases", (req, res) => {
  res.json({ message: "List of purchases" });
});
// app.get("/api/books/:id", (req, res) => {
//   const bookId = req.params.id;
//   res.json({ message: `Details of book with ID: ${bookId}` });
// });

// // CHAPTERS
// app.get("/api/chapters", (req, res) => {
//   res.json({ message: "List of chapters" });
// });

// // PURCHASES
// app.get("/api/purchases", (req, res) => {
//   res.json({ message: "List of purchases" });
// });

// // SUBSCRIPTIONS
// app.get("/api/subscriptions", (req, res) => {
//   res.json({ message: "List of subscriptions" });
// });

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
