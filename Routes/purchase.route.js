import router from "express";
import {
  createNewPurchase,
  getAllPurchases,
} from "../Controller/purchase.controller.js";

const purchasesRouter = router();

purchasesRouter.route("/").get(getAllPurchases).post(createNewPurchase);

export { purchasesRouter };
