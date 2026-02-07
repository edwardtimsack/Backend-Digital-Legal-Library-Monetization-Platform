import router from "express";
import {
  createNewUser,
  getAllUsers,
  getUserById,
  loginUser,
} from "../Controller/users.controller.js";

const usersRouter = router();

usersRouter.route("/").get(getAllUsers).post(createNewUser);
usersRouter.route("/:id").get(getUserById);
usersRouter.route("/login").post(loginUser);

export { usersRouter };
