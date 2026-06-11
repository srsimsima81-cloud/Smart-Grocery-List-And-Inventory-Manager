import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import GroceryForm from "../components/GroceryForm";

function AddItem(){

  return(

    <>
      <Navbar/>

      <div className="layout">

        <Sidebar/>

        <div className="content">

          <h1>
            Add Grocery Item
          </h1>

          <GroceryForm/>

        </div>

      </div>

    </>
  );
}

export default AddItem;