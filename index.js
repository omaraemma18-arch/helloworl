//1.dependencies
const express = require('express');
const path =require("path");
require('dotenv').config();
const mongoose = require('mongoose')


//importing routes
const inventoryRoutes = require("./routes/inventoryRoutes")
const authRoutes = require('./routes/authRoutes');

//2.instantiations
const app = express();

//3.configarations
//DB configarations
mongoose.connect(process.env.DATABASE,{})
mongoose.connection
.once('open',() =>{
    console.log('connected to monogodb successfully..');
})
.on('error',(err)=>{
    console.error('mongo DB connection error: ',err);
})

//set views engine to pug
app.set("view engine", "pug");//specify the view engine
app.set("views", path.join(__dirname, "views"));//speccifys the views directory


//4.middlware
//meddleware to parse form data
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));

// Simple request time logger
app.use((req, res, next) => {
   console.log("A new request received at " + Date.now());
next();
});

// //making a login user name available for all pug templates
// app.use((req,res,next)=>{
//     res.locals.users = req.session.userId ?{fullName: req.session.userName, role:req.session.userRole}:null;
//     next ()
// })

//5.routes using imported routes
//structure of a route
//app.METHOD(Path2D,HANDLER)
app.use("/inventory",inventoryRoutes);
app.use('/', authRoutes);

//serving html files
// app.get("/", (req,res)=>{
//     res.sendFile(__dirname + "/index.html")
// });
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/index.html"));
});

app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/dashboard.html"));
});

app.get("/inventory", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/inventory.html"));
});

app.get("/add-inventory", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/addInventory.html"));
});
app.post("/add-inventory", (req,res)=>{
   console.log(req.body); 
   res.send('inventory added successfully');
 });



// app.get("/signup", (req,res)=>{
//     res.sendFile(__dirname + "/register.html")
// });
app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/register.html"));
});
app.post("/signup", (req,res)=>{
    console.log(req.body); 
     res.send('signged in successfully');
});



//handling non existent routes
//should allwys be the last route
    app.use((req,res) =>{
    res.status(404).send('oopps route not found....')
    })  ;
//6.bootstraping
app.listen(3000, () => console.log('listening on port 3000')); // new