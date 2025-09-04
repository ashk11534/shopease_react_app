import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css"
import Header from "./components/Header";
import Shop from "./components/Shop";
import { Outlet } from "react-router-dom";
import Cart from "./components/Cart";

function App(){
  return <div className="container my-3">
    <Header/>
    <Outlet>
      <Shop/>
      <Cart/>
    </Outlet>
  </div>
}

export default App;