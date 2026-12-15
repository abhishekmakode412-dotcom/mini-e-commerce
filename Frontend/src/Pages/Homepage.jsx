import axios from "axios";
import { useState, useEffect } from "react";

import "../CSS/Home.css"
import { useNavigate } from "react-router-dom";
const Homepage = () => {
  const [product, setproduct] = useState([]);
  const Navigate = useNavigate();
  const fetchProducts = async () => {
    try{
      const response = await axios.get("http://localhost:4007/product/viewproduct");
      console.log("Products:", response.data);
      setproduct(response.data.viewproduct);
    }catch (error) {
      console.log("Fetch Product Error:",error.response?.data || error.message);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = async(productID)=>{
    const token = await localStorage.getItem("token");
    const response = await axios.post("http://localhost:4007/carts/add-to-cart" , 
      {
        productID : productID
      },
     {
       headers:{
          Authorization:`Bearer ${token}`
       }
     });
     alert("Product added to cart successfully!");
     console.log(response.data)

  }
   const  productdetail = (id) =>{
    Navigate(`/Productdetail/${id}`)
  }
  return (
    <div className="home_container">
      <div className="head_box">
        <h1>Products</h1>
      </div>

      <div className="product_show_box">
        {product.length > 0 ? (
          product.map((items) => (
            <div  onClick={()=>{
              productdetail(items._id)
            }} className="product_card" key={items._id}>
              <img
                src={`http://localhost:4007/uploads/${items.image}`}
                alt={items.name}
              />

              <h3>{items.name}</h3>
              <p>Price: ₹{items.price}</p>
              <p>{items.description}</p>

              <button onClick={(e) =>{  
                e.stopPropagation();
                handleAddToCart(items._id)}}>Add to Cart</button>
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