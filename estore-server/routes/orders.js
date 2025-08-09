const express = require('express');
const pool = require("../shared/pool");
const orders = express.Router();
const checkToken = require("../shared/checkToken")

orders.post("/add", checkToken, async (req,res)=>{
    const {
        userName,
        userEmail,
        address,
        city,
        state,
        pin,
        total,
        orderDetails
    } = req.body;
    try{
        //get user ID
        const [users]=await pool.query("SELECT id FROM users WHERE email=?",[userEmail]);

        if (users.length === 0){
            return res.status(404).json({message:"User not found"});
        }

        const userId = users[0].id;

        //insert order
        const [orderResult]=await pool.query("INSERT INTO orders (userId,userName,city,total,address,state,pin) VALUES (?,?,?,?,?,?,?)",[userId,userName,city,total,address,state,pin]);
         const orderId = orderResult.insertId;
         
         // Insert order details
         const insertPromises = orderDetails.map((item)=>
            pool.query(`insert into orderdetails (orderId, productId, qty, price, amount ) values(?,?,?,?,?)`,[orderId, item.productId, item.qty, item.price, item.amount])
        );
        await Promise.all(insertPromises);

        res.status(201).json({ message: "Order placed successfully.."});

        } catch (error) {
            console.log("order placed error", error);
            res.status(500).json({
                error: error.code || "INTERNAL ERROR",
                message: error.message || "Something went wrong..",
            });
        }


});

orders.get('/allorders', checkToken, async (req, res)=>{
    const {userEmail} = req.query;

    try {
        const [users] = await pool.query('SELECT id FROM users WHERE email = ?',[userEmail]);
        if (users.length ===0) {
            return res.status(400).json({
                message: "user not Found",
            })
        }

        const userId = users[0].id;

        const [ordersData] = await pool.query(`SELECT orderId, DATE_FORMAT(orderDate, '%m/%d/%Y') as orderDate, userName, address, city, state, pin, total FROM orders WHERE userId = ?`, [userId]);

        const allOrders = ordersData.map((order)=> ({
            OrderId: order.orderId,
            userName: order.userName,
            address: order.address,
            city: order.city,
            state: order.state,
            pin: order.pin,
            total: order.total,
            orderDate: order.orderDate
        }));

        res.status(200).json(allOrders);

    }catch (error) {
        console.log('error in fetching orders:', error);
        res.status(500).json({
            error:error.code || "Internal_error",
            message: error.message || "something went Wrong",
        })

    }
});

orders.get("/orderproducts",checkToken, async (req, res)=>{
    const { orderId } = req.query;
    
    try {
        const [orderproducts] = await pool.query(`SELECT od.productId, p.product_name, p.product_img, od.qty, od.price, od.amount FROM orderDetails od JOIN products p ON od.productId = p.id WHERE od.orderId = ?`, [orderId]);
         const orderDetails = orderproducts.map((item)=> ({
            productId: item.productId,
            productName:item.product_name,
            productImage: item.product_img,
            qty: item.qty,
            price: item.price,
            amount: item.amount,
         }));

         res.status(200).json(orderDetails);
    } catch (error) {
        console.log('error in fetching order products:', error);
        res.status(500).json({
            error:error.code || "Internal_error",
            message: error.message || "something went Wrong",
        });


    }

})

module.exports = orders;