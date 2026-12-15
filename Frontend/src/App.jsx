import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";

import HomePage from "./Pages/Homepage.jsx";
import LoginPage from "./Pages/LoginPage.jsx";
import SignupPage from "./Pages/SignupPage.jsx";
import ProductPage from "./Pages/ProductPage.jsx";
import CartPage from "./Pages/Cart.jsx";
import Productdetail from "./Pages/Productdetail.jsx";


const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
         <Route path="/productdetail/:id" element={<Productdetail/>} />
      </Routes>

      <Footer />
    </>
  ); 
};

export default App;