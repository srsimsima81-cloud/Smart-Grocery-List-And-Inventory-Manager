const GroceryItem = require("../models/GroceryItem");


// ADD ITEM

const addItem = async (req, res) => {
  try {
    const {
      itemName,
      category,
      quantity,
      unit,
      minimumThreshold,
      expiryDate
    } = req.body;

    const item = await GroceryItem.create({
      user: req.user._id,
      itemName,
      category,
      quantity,
      unit,
      minimumThreshold,
      expiryDate
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL ITEMS

const getItems = async (req, res) => {
  try {
    const search =
      req.query.search || "";

    const category =
      req.query.category || "";

    const query = {
      user: req.user._id
    };

    if (search) {
      query.itemName = {
        $regex: search,
        $options: "i"
      };
    }

    if (category) {
      query.category = category;
    }

    const items =
      await GroceryItem.find(query)
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET SINGLE ITEM

const getItemById = async (
  req,
  res
) => {
  try {
    const item =
      await GroceryItem.findById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE ITEM

const updateItem = async (
  req,
  res
) => {
  try {
    const item =
      await GroceryItem.findById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    item.itemName =
      req.body.itemName ||
      item.itemName;

    item.category =
      req.body.category ||
      item.category;

    item.quantity =
      req.body.quantity ??
      item.quantity;

    item.unit =
      req.body.unit ||
      item.unit;

    item.minimumThreshold =
      req.body.minimumThreshold ??
      item.minimumThreshold;

    item.expiryDate =
      req.body.expiryDate ||
      item.expiryDate;

    const updated =
      await item.save();

    res.json(updated);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE ITEM

const deleteItem = async (
  req,
  res
) => {
  try {
    const item =
      await GroceryItem.findById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    await item.deleteOne();

    res.json({
      message:
        "Item deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// INCREASE QUANTITY

const increaseQuantity =
  async (req, res) => {
    try {
      const item =
        await GroceryItem.findById(
          req.params.id
        );

      item.quantity += 1;

      await item.save();

      res.json(item);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };


// DECREASE QUANTITY

const decreaseQuantity =
  async (req, res) => {
    try {
      const item =
        await GroceryItem.findById(
          req.params.id
        );

      if (item.quantity > 0) {
        item.quantity -= 1;
      }

      await item.save();

      res.json(item);
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

module.exports = {
  addItem,
  getItems,
  getItemById,
  updateItem,
  deleteItem,
  increaseQuantity,
  decreaseQuantity
};