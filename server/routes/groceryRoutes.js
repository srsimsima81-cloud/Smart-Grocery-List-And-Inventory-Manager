const express =
  require("express");

const router =
  express.Router();

const {
  addItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  increaseQuantity,
  decreaseQuantity
} = require(
  "../controllers/groceryController"
);

const {
  protect
} = require(
  "../middleware/authMiddleware"
);


router.post(
  "/",
  protect,
  addItem
);

router.get(
  "/",
  protect,
  getItems
);

router.get(
  "/:id",
  protect,
  getItemById
);

router.put(
  "/:id",
  protect,
  updateItem
);

router.delete(
  "/:id",
  protect,
  deleteItem
);

router.put(
  "/increase/:id",
  protect,
  increaseQuantity
);

router.put(
  "/decrease/:id",
  protect,
  decreaseQuantity
);

module.exports = router;