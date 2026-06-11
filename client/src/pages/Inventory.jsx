import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import InventoryTable from "../components/InventoryTable";

import API from "../services/api";

function Inventory() {

  const [items, setItems] =
    useState([]);

  const fetchItems =
    async () => {

      try {

        const res =
          await API.get(
            "/grocery"
          );

        setItems(
          res.data
        );

      } catch (error) {

        console.log(
          error
        );

      }
    };

  useEffect(() => {

    fetchItems();

  }, []);

  return (

    <>
      <Navbar />

      <div className="layout">

        <Sidebar />

        <div className="content">

          <h1>
            Inventory
          </h1>

          <InventoryTable
            items={items}
            fetchItems={fetchItems}
          />

        </div>

      </div>

    </>
  );
}

export default Inventory;