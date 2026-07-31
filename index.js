//1.dependencies
const express = require('express');
const path =require("path");

//importing routes
const inventoryRoutes = require("./routes/inventoryRoutes")

//2.instantiations
const app = express();

//3.configarations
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

//5.routes
//structure of a route
//app.METHOD(Path2D,HANDLER)


//serving html files
// app.get("/", (req,res)=>{
//     res.sendFile(__dirname + "/index.html")
// });
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/index.html"));
});

// app.get("/login", (req, res) => {
//     res.sendFile(path.join(__dirname, "/views/html/login.html"));
// });

app.get("/inventory", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/inventory.html"));
});

app.use("/inventory",inventoryRoutes);

// app.get("/signup", (req,res)=>{
//     res.sendFile(__dirname + "/register.html")
// });
app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/html/register.html"));
});

app.post("/signup", (req,res)=>{
    console.log(req.body);
});



//handling non existent routes
//should allwys be the last route
    app.use((req,res) =>{
    res.status(404).send('oopps route not found....')
    })  ;
//6.bootstraping
app.listen(3000, () => console.log('listening on port 3000')); // new