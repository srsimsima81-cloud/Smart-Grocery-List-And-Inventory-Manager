import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import API from "../services/api";

function Alerts() {

  const [lowStockItems, setLowStockItems] =
    useState([]);

  const [expiringItems, setExpiringItems] =
    useState([]);

  useEffect(() => {

    fetchAlerts();

  }, []);

  const fetchAlerts =
    async () => {

      try {

        const res =
          await API.get(
            "/grocery"
          );

        const items =
          res.data;

        const lowStock =
          items.filter(
            item =>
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

        const expiring =
          items.filter(
            item =>
              item.expiryDate &&
              new Date(
                item.expiryDate
              ) <= next7Days
          );

        setLowStockItems(
          lowStock
        );

        setExpiringItems(
          expiring
        );

      } catch (error) {

        console.log(error);

      }
    };

  return (

    <>
      <Navbar />

      <div className="layout">

        <Sidebar />

        <div className="content">

          <h1>
            Alerts
          </h1>

          <div className="card">

            <h2>
              ⚠️ Low Stock Alerts
            </h2>

            {lowStockItems.length === 0 ? (

              <p>
                No Low Stock Items
              </p>

            ) : (

              lowStockItems.map(
                item => (

                  <div
                    key={item._id}
                    style={{
                      marginBottom:
                        "10px"
                    }}
                  >
                    <strong>
                      {
                        item.itemName
                      }
                    </strong>

                    <br />

                    Qty:
                    {" "}
                    {
                      item.quantity
                    }

                    {" / Threshold "}
                    {
                      item.minimumThreshold
                    }
                  </div>

                )
              )

            )}

          </div>

          <div className="card">

            <h2>
              ⏰ Expiry Alerts
            </h2>

            {expiringItems.length === 0 ? (

              <p>
                No Expiring Items
              </p>

            ) : (

              expiringItems.map(
                item => (

                  <div
                    key={item._id}
                    style={{
                      marginBottom:
                        "10px"
                    }}
                  >
                    <strong>
                      {
                        item.itemName
                      }
                    </strong>

                    <br />

                    Expires:
                    {" "}
                    {
                      new Date(
                        item.expiryDate
                      ).toLocaleDateString()
                    }
                  </div>

                )
              )

            )}

          </div>

        </div>

      </div>

    </>
  );
}

export default Alerts;