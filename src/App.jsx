import { Routes, Route } from "react-router";
import HomePage from "./Components/HomePage";

import DetailsPage from "./Components/DetailsPage";
import NavBar from "./NavBar";
import Cart from "./Components/Cart";

function App() {


  return (
    <>

      <NavBar></NavBar>
      <Routes>
        <Route index element={<HomePage />}></Route>
        <Route path="details/:id" element={<DetailsPage />}></Route>
        <Route path = "cart" element = {<Cart/>}></Route>
      </Routes>

    </>


  );
}

export default App
