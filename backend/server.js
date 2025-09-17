const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const connectDB = require("./db/db"); 
const useRouters = require("./routes/user-routes");

const app = express();
PORT = 7000

app.use(express.json());

app.use(cors());
app.use(bodyParser.json());

app.use("/api/users", useRouters);

connectDB();

app.listen(PORT,()=>{
    console.log(`Server runing...${PORT}`)
});