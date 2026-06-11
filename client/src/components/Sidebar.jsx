import { NavLink, useNavigate } from "react-router-dom";
function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  return (

    <div className="sidebar">

      <h2 className="sidebar-logo">
        🌿StockLeaf
      </h2>

      <NavLink to="/dashboard">
  📊 Dashboard
</NavLink>

<NavLink to="/inventory">
  📦 Inventory
</NavLink>

<NavLink to="/add-item">
  ➕ Add Item
</NavLink>

<NavLink to="/alerts">
  ⚠️ Alerts
</NavLink>

      <button onClick={logout}>
        🚪 Logout
      </button>

    </div>

  );
}

export default Sidebar;