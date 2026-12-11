const express =require("express")
const router = express.Router()

const ORDER = require("../Models/orderSchema")
const PRODUCT = require("../Models/productSchema")
const { jwttoken } = require("../Jwt/Jwt")

router.post("/orders/:id" , jwttoken , async(req , res)=>{
    try {
         const id = req.params.id;
         const orderproduct = await PRODUCT.findById(id)
         if(!orderproduct){
         return res.status(404).json({message:"product not found"})
     }
     const {shippingaddress,paymentMethod,quantity} = req.body
     const neworder = await ORDER.create({
     coustomer:req.payload._id,
     items :[
        {
            product : orderproduct._id,
            name: orderproduct.name,
            price : orderproduct.price,
            image :orderproduct.image,   
            quantity:quantity    
        }
     ],
      shippingaddress,
      paymentMethod: paymentMethod || "COD",
      paymentStatus: "pending",
      orderStatus: "placed",
      totalAmount :orderproduct.price*quantity
   })
       await neworder.save()
       res.status(200).json({message:"order placed successfully :",
       order:neworder
      })  
    } catch (error) {
           res.status(500).json({message:"internally server error :",
            error : error.message
        })  
    }
})

router.get("/my-orders",jwttoken , async(req , res)=>{
      try {
        const orders = await ORDER.find({coustomer:req.payload._id})
      if(!orders){
        return res.status(404).json({message:"no orders"})
      }
      res.status(201).json({message:"order is : ", orders:orders})
      } catch (error) {
        res.status(500).json({message:"internal server error " , error:error.message})
      }
})

router.delete("/order-cancel" ,jwttoken, async(req , res)=>{
     try { 
        const { orderID } = req.body
        if(!orderID){
            return res.status(400).json({
                message:"order_ID is required"
            }) 
        }
         const order = await ORDER.findOne( {
            orderID:orderID,
            coustomer:req.payload._id
         })
         if(!order){
            return res.status(404).json({
                  message:"order is not found"  
            })
        }
        if(order.orderStatus == "delivered"){
            return res.status(200).json({
                message:"order is delivered not cancell after"
            })
        }
         if(order.orderStatus == "cancelled"){
            return res.status(200).json({
                message:"order is delivered not cancell after"
            })
        }
        order.orderStatus = "cancelled"
        await order.save()
        res.status(200).json({
         message:"order is cancel : ",
         order:order
        })
       } catch (error) {  
          res.status(200).json({
            message:"internal server error : ",
            error:error.message
        })
     }
})
module.exports = router