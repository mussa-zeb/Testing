import express from "express";
import productModel from "../model/Product.model.js";

const route = express.Router();



route.post("/productCreate", async (req, res) => {
  try {
    const productData = await productModel.create(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: productData,
    });
  } catch (error) {
    console.log("Create Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



route.get("/getAllProducts", async (req, res) => {
  try {
    const products = await productModel.find();

    res.status(200).json({
      success: true,
      products: products,
    });
  } catch (error) {
    console.log("Get All Products Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



route.post("/getOneProduct", async (req, res) => {
  try {
    const { id } = req.body;

    console.log("Get One Product ID:", id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const productData = await productModel.findById(id);

    if (!productData) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      Product: productData,
    });
  } catch (error) {
    console.log("Get One Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


route.post("/productUpdate", async (req, res) => {
  try {
    const {
      id,
      name,
      imageUrl,
      price,
      category,
      notes,
    } = req.body;

    console.log("Update Product ID:", id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const productData = await productModel.findById(id);

    if (!productData) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    productData.name = name;
    productData.imageUrl = imageUrl;
    productData.price = price;
    productData.category = category;
    productData.notes = notes;

    const updatedProduct = await productData.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (error) {
    console.log("Update Product Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});



route.post("/ProductDelete", async (req, res) => {
  try {
    const { id } = req.body;

    console.log("Delete Product ID:", id);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const deletedProduct =
      await productModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product: deletedProduct,
    });
  } catch (error) {
    console.log("Delete Product Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default route;