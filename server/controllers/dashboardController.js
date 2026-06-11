const GroceryItem =
  require("../models/GroceryItem");

const getDashboard =
  async (req, res) => {
    try {
      const items =
        await GroceryItem.find({
          user: req.user._id
        });

      const totalItems =
        items.length;

      const lowStockItems =
        items.filter(
          (item) =>
            item.quantity <=
            item.minimumThreshold
        );

      const today =
        new Date();

      const next7Days =
        new Date();

      next7Days.setDate(
        today.getDate() + 7
      );

      const expiringItems =
        items.filter(
          (item) =>
            item.expiryDate &&
            new Date(
              item.expiryDate
            ) <= next7Days
        );

      res.json({
        totalItems,
        lowStockCount:
          lowStockItems.length,
        expiringCount:
          expiringItems.length,
        lowStockItems,
        expiringItems
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

module.exports = {
  getDashboard
};