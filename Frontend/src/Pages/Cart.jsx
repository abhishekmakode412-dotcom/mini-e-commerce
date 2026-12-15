import { useEffect, useState } from "react"
import axios from "axios"
import "../CSS/Cart.css"
const Cart = () => {
  const [cart, setcart] = useState([]);
  const [loading, setloading] = useState(true);

  const fetchcart = async()=>{
    try {
       const token = await localStorage.getItem("token");
    const response = await axios.get("http://localhost:4007/carts/showall-cart-products",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      });
      setcart(response.data.getcart?.[0]?.items || []);
      console.log(response.data)
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setloading(false);
    }
  }
  useEffect(()=>{
    fetchcart();
  },[])
  if (loading) {
    return <h2>Loading...</h2>;
  }
  return (
     <div>
      <h1>My Cart</h1>

      {cart.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (

        cart.map((item, index) => (
          <div key={index}>

            <img
              src={`http://localhost:4007/uploads/${item.image}`}
              alt={item.name}
              width="100"
            />

            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <p>Stock: {item.stock}</p>

          </div>
        ))

      )}

    </div>
  )
}

export default Cart