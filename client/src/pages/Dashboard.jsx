import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import API from "../services/api";

function Dashboard() {

  const [dashboardData,
    setDashboardData] =
    useState({
      totalItems: 0,
      lowStockCount: 0,
      expiringCount: 0
    });

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard =
    async () => {

      try {

        const res =
          await API.get(
            "/dashboard"
          );

        setDashboardData(
          res.data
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
            Dashboard
          </h1>

          <br />

          <div className="stats-grid">

            <div className="stat-card">

              <h3>
                Total Inventory
              </h3>

              <h1>
                {
                  dashboardData.totalItems
                }
              </h1>

            </div>

            <div className="stat-card">

              <h3>
                Low Stock
              </h3>

              <h1>
                {
                  dashboardData.lowStockCount
                }
              </h1>

            </div>

            <div className="stat-card">

              <h3>
                Expiry Alerts
              </h3>

              <h1>
                {
                  dashboardData.expiringCount
                }
              </h1>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default Dashboard;