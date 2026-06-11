import { useState } from "react";
import API from "../services/api";

function GroceryForm() {

  const [formData, setFormData] =
    useState({
      itemName: "",
      category: "",
      quantity: "",
      unit: "",
      minimumThreshold: "",
      expiryDate: ""
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/grocery",
        formData
      );

      alert(
        "Item Added Successfully"
      );

      setFormData({
        itemName: "",
        category: "",
        quantity: "",
        unit: "",
        minimumThreshold: "",
        expiryDate: ""
      });

    } catch (error) {

      console.log(error);

      alert(
        "Failed to Add Item"
      );

    }
  };

  return (

    <div className="card">

      <h2>
        Add New Item
      </h2>

      <form
        onSubmit={handleSubmit}
      >

        <input
          name="itemName"
          placeholder="Item Name"
          value={formData.itemName}
          onChange={handleChange}
        />

        <input
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
        />

        <input
          name="unit"
          placeholder="Unit"
          value={formData.unit}
          onChange={handleChange}
        />

        <input
          type="number"
          name="minimumThreshold"
          placeholder="Low Stock Threshold"
          value={formData.minimumThreshold}
          onChange={handleChange}
        />

        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
        />

        <button type="submit">
          Add Item
        </button>

      </form>

    </div>

  );
}

export default GroceryForm;