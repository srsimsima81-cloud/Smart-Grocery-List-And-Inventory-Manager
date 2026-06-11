import { useEffect, useState } from "react";
import API from "../services/api";

function InventoryTable() {

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const fetchItems = async () => {
    try {
      const res = await API.get(
        `/grocery?search=${search}`
      );

      setItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [search]);

  const deleteItem = async (id) => {

  const confirmDelete =
    window.confirm(
      "Delete this item?"
    );

  if (!confirmDelete) return;

  await API.delete(
    `/grocery/${id}`
  );

  fetchItems();
};

  const increaseQuantity = async (id) => {
    await API.put(`/grocery/increase/${id}`);
    fetchItems();
  };

  const decreaseQuantity = async (id) => {
    await API.put(`/grocery/decrease/${id}`);
    fetchItems();
  };

  return (
    <div className="card">

      <h2>Inventory</h2>

      <input
        type="text"
        placeholder="Search Item..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {items?.map((item) => (

            <tr key={item._id}>

              <td>{item.itemName}</td>

              <td>{item.category}</td>

              <td>{item.quantity}</td>

              <td>{item.unit}</td>

<td>

  <button
    style={{ marginRight: "5px" }}
    onClick={() =>
      increaseQuantity(item._id)
    }
  >
    +
  </button>

  <button
    style={{ marginRight: "5px" }}
    onClick={() =>
      decreaseQuantity(item._id)
    }
  >
    -
  </button>

  <button
    onClick={() =>
      deleteItem(item._id)
    }
  >
    Delete
  </button>

</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default InventoryTable;