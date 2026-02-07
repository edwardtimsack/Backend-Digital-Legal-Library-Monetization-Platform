import router from "express";
import {
  createNewChapter,
  getAllChapters,
  getChapterById,
  updateChapterHandler,
  deleteChapterHandler,
} from "../Controller/chapters.controller.js";
import { adminMiddleware } from "../Utils/adminMiddleware.js";

const chaptersRouter = router();

chaptersRouter.route("/").get(getAllChapters).post(adminMiddleware, createNewChapter);
chaptersRouter.route("/:id").get(getChapterById).put(adminMiddleware, updateChapterHandler).delete(adminMiddleware, deleteChapterHandler);

export { chaptersRouter };
