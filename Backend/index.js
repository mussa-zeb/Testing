import express from "express";
import cors from "cors";
import DatabaseConnection from "./DataBase/DatabaseConnection.js";
import Supplier from "./routes/supplier.route.js"
import Customer from "./routes/customer.route.js"
import LoginRoutes from "./Routes/login.routes.js"



await DatabaseConnection();


let app = express();
app.use(cors());
app.use(express.json());





app.use("/Suppliers", Supplier);
app.use("/Customers", Customer);
app.use("/Loing", LoginRoutes);




app.listen(4000, () => console.log("Server running on port 4000"));