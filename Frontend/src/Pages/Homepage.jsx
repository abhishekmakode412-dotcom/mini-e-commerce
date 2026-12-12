import axios from "axios";
import { useState, useEffect } from "react";
import "../CSS/Home.css"
const Homepage = () => {
  const [product, setproduct] = useState([]);
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:4007/product/viewproduct");
      console.log("Products:", response.data);
      setproduct(response.data.viewproduct);
    } catch (error) {
      console.log("Fetch Product Error:",error.response?.data || error.message);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div className="home_container">
      <div className="head_box">
        <h1>Products</h1>
      </div>

      <div className="product_show_box">
        {product.length > 0 ? (
          product.map((items) => (
            <div className="product_card" key={items._id}>
              <img
                src={`http://localhost:4007/uploads/${items.image}`}
                alt={items.name}
              />

              <h3>{items.name}</h3>
              <p>Price: ₹{items.price}</p>
              <p>{items.description}</p>

              <button>Add to Cart</button>
            </div>
          ))
        ) : (
          <p>No Products Available</p>
        )}
      </div>
    </div>
  );
};

export default Homepage;