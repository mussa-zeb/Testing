import express from "express";
import SupplierModel from "../models/supplier.model.js"

let route = express.Router();

route.post("/CreateSupplier", async (req, res) => {
  try {
    let dataFromFrontend = await SupplierModel.create(req.body);
    res.json({
      success: true,
      message: "Data Stored In DataBase",
      dataFromFrontend,
    });
  } catch (error) {
    console.log("Error");
  }
});

route.get("/GetAllSupplier", async (req, res) => {
  try {
    let DataToTransferToFrontend = await SupplierModel.find();
    res.json({
      success: true,
      message: "All Data In Database",
      data: DataToTransferToFrontend,
    });
  } catch (error) {
    console.log("Error");
  }
});

export default route;