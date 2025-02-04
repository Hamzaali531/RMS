import Product from "../models/product.model.js";
import mongoose from "mongoose";
import Category from "../models/category.model.js";

const deleteProduct = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Product Id is required" });
    }

    const product = await Product.findById( id );
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    await Product.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const addProduct = async (req, res, next) => {
  try {
    const { name, description, price, quantity, image, categoryId } = req.body;
    if (!name || !description || !price || !image || !categoryId) {
      res.status(404).json({
        error: "Name, Description, Price, category and image is Required",
      });
    }
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return res.status(400).json({ error: "Invalid Category ID format." });
    }

    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      return res.status(404).json({ error: "Category not found." });
    }

    const newProduct = new Product({
      name,
      description,
      price,
      quantity,
      image,
      categoryId,
    });
    const savedProduct = await newProduct.save();
    res.status(201).json({
      success: true,
      message: "Product saved successfully",
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ error: "Product Id is required" });
    }
    const updateData = req.body;
    if(!mongoose.Types.ObjectId.isValid(updateData.categoryId)){
      return res.status(400).json({ error: "Invalid Category ID." });
    }
    const existingProduct = await Product.findById(productId);
    if (!existingProduct) {
      return res.status(404).json({ error: "Product not Found" });
    }
    await Product.findByIdAndUpdate(productId, updateData, { new: true });
    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updateData,
    });
  } catch (error) {
    next(error);
  }
};

export { addProduct, deleteProduct, updateProduct };
