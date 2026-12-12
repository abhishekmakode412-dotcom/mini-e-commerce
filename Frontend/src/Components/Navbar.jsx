import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import "../CSS/Navbar.css";

const Navbar = () => {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search Product:", search);
  };

  return (
    <div className="main_nav">
      <div className="left_part">
        <img
          src="https://t3.ftcdn.net/jpg/02/47/48/00/360_F_247480017_ST4hotATsrcErAja0VzdUsrrVBMIcE4u.jpg"
          alt="ShopCart"
        />
        <h2>ShopCart</h2>
      </div>
      <form className="search_box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">
          <Search size={20} />
        </button>
      </form>
      <div className="right_part">
        <Link to="/">Home</Link>
        <Link to="/products">Product</Link>
        <Link to="/cart" className="nav_icon">
          <ShoppingCart size={20} />
          Cart
        </Link>
        <Link to="/login" className="nav_icon">
          <User size={20} />
          Login
        </Link>
        <Link to="/signup" className="nav_icon">
          <User size={20} />
          signup
        </Link>
      </div>

    </div>
  );
};

export default Navbar;