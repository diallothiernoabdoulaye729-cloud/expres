// require express
const express = require("express");

//create an instance of express
const app = express();

// set public folder as static
app.use(express.static("public"));

//declare a PORT
const PORT = 4000;

//run server
app.listen(PORT, (error) => {
  error
    ? console.log("error starting serving: ", error)
    : console.log(`server is running on http://localhost:${PORT}`);
});

// require checkDate
const checkDate = require("./middlewares/checkDate");
app.use(checkDate);

// route test
// app.get('/',(req, res)=>{
//     res.send("Welcome to Express server")
// })

// set pug
app.set("view engine", "pug");
app.set("views", "./views");

// route home pug
app.get("/", (req, res) => {
  res.render("home");
});

// route services pug
app.get("/services", (req, res) => {
  res.render("services");
});

// route contact pug
app.get("/contact", (req, res) => {
  res.render("contact");
});
