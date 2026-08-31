import express from "express";
import cors from "cors";

import DbConnection from "./DataBase/DBConnection.js";

import ProductRoute from "./routes/Product.route.js";

const app = express();

app.use(cors());
app.use(express.json());

DbConnection();


app.use("/products", ProductRoute);

         






const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});