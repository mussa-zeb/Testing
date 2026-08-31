import express from "express";
import CustomerModel from "../models/customer.model.js"

let route = express.Router();

route.post("/CreateCustomer", async (req, res) => {
  try {
    let dataFromFrontend = await CustomerModel.create(req.body);
    res.json({
      success: true,
      message: "Data Stored In DataBase",
      dataFromFrontend,
    });
  } catch (error) {
    console.log("Error");
  }
});

route.get("/GetAllCustomer", async (req, res) => {
  try {
    let DataToTransferToFrontend = await CustomerModel.find();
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