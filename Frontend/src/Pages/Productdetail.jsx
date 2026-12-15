import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom"
import '../CSS/Productdetail.css'
import axios from "axios";
const Productdetail = () => {
     const { id } = useParams();
    const [product, setproduct] = useState([])
    const fetchproductdetail = async() => {
       
        console.log(id);
        const response = await axios.get(`http://localhost:4007/product/viewproduct/${id}`);
        setproduct(response.data.response)
    }

    useEffect(()=>{
         fetchproductdetail()
    },[id])
  return (
    <div className='product_detail_box'>
        <div className='imhg_box'>
            <img src={`http://localhost:4007/uploads/${product.image} `} alt={`${product.name}`}/>
        </div>
        <div className='detail_show'>
            <h2 className='proname'>Product Name : {product.name}</h2>
            <p className='proprice'>Price : {product.price}</p>
            <p className='prorating'>rating : {product.rating}</p>
            <p className='prostock'>Stock : {product.stock}</p>
            <div className='btn-box'>BUY</div>
        </div>
       
    </div>
  )
}

export default Productdetail