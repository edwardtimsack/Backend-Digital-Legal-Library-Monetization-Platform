import FatuboDB from "../Model/connect.js";
import {
  CreatePurchase,
  insertPurchase,
  selectPurchases,
} from "../Model/purchase.modal.js";

const CreatePurchasesTable = FatuboDB.run(CreatePurchase, (err) => {
  if (err) {
    console.error("Error creating purchases table:", err.message);
  } else {
    console.log("Purchases table created or already exists.");
  }
});

const createNewPurchase = (req, res) => {
  const { title, description, cover_image, price, is_free } = req.body;
  FatuboDB.run(
    insertPurchase,
    [title, description, cover_image, price, is_free],
    (err) => {
      if (err) {
        console.error("Error creating new purchase:", err.message);
        res.status(500).json({ error: "Failed to create new purchase" });
      } else {
        console.log("New purchase created successfully.");
        res.send("Purchase created successfully");
      }
    },
  );
};

const getAllPurchases = (req, res) => {
  FatuboDB.all(selectPurchases, [], (err, rows) => {
    if (err) {
      console.error("Error fetching purchases:", err.message);
      res.status(500).json({ error: "Failed to fetch purchases" });
    } else {
      res.json(rows);
    }
  });
};

export { CreatePurchasesTable, createNewPurchase, getAllPurchases };
