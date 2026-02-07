import FatuboDB from "../Model/connect.js";
import {
  CreateChapter,
  insertChapter,
  selectChapters,
  selectChapterById,
  updateChapter,
  deleteChapter,
} from "../Model/chapters.modal.js";

const CreateChaptersTable = FatuboDB.run(CreateChapter, (err) => {
  if (err) {
    console.error("Error creating chapters table:", err.message);
  } else {
    console.log("Chapters table created or already exists.");
  }
});

const createNewChapter = (req, res) => {
  const { book_id, title, content, order_number } = req.body;
  FatuboDB.run(
    insertChapter,
    [book_id, title, content, order_number],
    (err) => {
      if (err) {
        console.error("Error creating new chapter:", err.message);
        res.status(500).json({ error: "Failed to create new chapter" });
      } else {
        console.log("New chapter created successfully.");
        res.send("Chapter created successfully");
      }
    },
  );
};

const getAllChapters = (req, res) => {
  FatuboDB.all(selectChapters, [], (err, rows) => {
    if (err) {
      console.error("Error fetching chapters:", err.message);
      res.status(500).json({ error: "Failed to fetch chapters" });
    } else {
      res.json(rows);
    }
  });
};

const getChapterById = (req, res) => {
  const { id } = req.params;
  FatuboDB.get(selectChapterById, [id], (err, row) => {
    if (err) {
      console.error("Error fetching chapter by id:", err.message);
      res.status(500).json({ error: "Failed to fetch chapter" });
    } else if (!row) {
      res.status(404).json({ error: "Chapter not found" });
    } else {
      res.json(row);
    }
  });
};

const updateChapterHandler = (req, res) => {
  const { id } = req.params;
  const { book_id, title, content, order_number } = req.body;
  FatuboDB.run(
    updateChapter,
    [book_id, title, content, order_number, id],
    (err) => {
      if (err) {
        console.error("Error updating chapter:", err.message);
        res.status(500).json({ error: "Failed to update chapter" });
      } else {
        console.log("Chapter updated successfully.");
        res.send("Chapter updated successfully");
      }
    },
  );
};

const deleteChapterHandler = (req, res) => {
  const { id } = req.params;
  FatuboDB.run(deleteChapter, [id], (err) => {
    if (err) {
      console.error("Error deleting chapter:", err.message);
      res.status(500).json({ error: "Failed to delete chapter" });
    } else {
      console.log("Chapter deleted successfully.");
      res.send("Chapter deleted successfully");
    }
  });
};

export { CreateChaptersTable, createNewChapter, getAllChapters, getChapterById, updateChapterHandler, deleteChapterHandler };
