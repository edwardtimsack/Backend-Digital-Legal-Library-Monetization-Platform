import FatuboDB from "../Model/connect.js";
import {
  CreateBook,
  insertBook,
  selectBooks,
  selectBookById,
  updateBook,
  deleteBook,
} from "../Model/books.modal.js";

const CreateBooksTable = FatuboDB.run(CreateBook, (err) => {
  if (err) {
    console.error("Error creating books table:", err.message);
  } else {
    console.log("Books table created or already exists.");
  }
});

const createNewBook = (req, res) => {
  const { title, description, cover_image, price, is_free } = req.body;
  FatuboDB.run(
    insertBook,
    [title, description, cover_image, price, is_free],
    (err) => {
      if (err) {
        console.error("Error creating new book:", err.message);
        res.status(500).json({ error: "Failed to create new book" });
      } else {
        console.log("New book created successfully.");
        res.send("Book created successfully");
      }
    },
  );
};

const getAllBooks = (req, res) => {
  FatuboDB.all(selectBooks, [], (err, rows) => {
    if (err) {
      console.error("Error fetching books:", err.message);
      res.status(500).json({ error: "Failed to fetch books" });
    } else {
      res.json(rows);
    }
  });
};

const getBookById = (req, res) => {
  const { id } = req.params;
  FatuboDB.get(selectBookById, [id], (err, row) => {
    if (err) {
      console.error("Error fetching book by id:", err.message);
      res.status(500).json({ error: "Failed to fetch book" });
    } else if (!row) {
      res.status(404).json({ error: "Book not found" });
    } else {
      res.json(row);
    }
  });
};

const updateBookHandler = (req, res) => {
  const { id } = req.params;
  const { title, description, cover_image, price, is_free } = req.body;
  FatuboDB.run(
    updateBook,
    [title, description, cover_image, price, is_free, id],
    (err) => {
      if (err) {
        console.error("Error updating book:", err.message);
        res.status(500).json({ error: "Failed to update book" });
      } else {
        console.log("Book updated successfully.");
        res.send("Book updated successfully");
      }
    },
  );
};

const deleteBookHandler = (req, res) => {
  const { id } = req.params;
  FatuboDB.run(deleteBook, [id], (err) => {
    if (err) {
      console.error("Error deleting book:", err.message);
      res.status(500).json({ error: "Failed to delete book" });
    } else {
      console.log("Book deleted successfully.");
      res.send("Book deleted successfully");
    }
  });
};

export { CreateBooksTable, createNewBook, getAllBooks, getBookById, updateBookHandler, deleteBookHandler };
