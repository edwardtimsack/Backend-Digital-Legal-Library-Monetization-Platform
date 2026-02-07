import router from "express";
import { createNewBook, getAllBooks, getBookById, updateBookHandler, deleteBookHandler } from "../Controller/books.controller.js";
import { adminMiddleware } from "../Utils/adminMiddleware.js";

const booksRouter = router();

booksRouter.route("/").get(getAllBooks).post(adminMiddleware, createNewBook);
booksRouter.route("/:id").get(getBookById).put(adminMiddleware, updateBookHandler).delete(adminMiddleware, deleteBookHandler);

export { booksRouter };
