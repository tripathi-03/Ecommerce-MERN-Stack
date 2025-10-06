import slugify from "slugify";
import Category from "../models/categoryModel.js";

export const createCategoryController = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(401).json({
        message: "category name is required",
      });
    }

    const existingcategory = await Category.findOne({ name });
    if (existingcategory) {
      return res.status(200).json({
        success: false,
        message: "category already exists",
      });
    }

    const category = await Category.create({
      name,
      slug: slugify(name, { lower: true }),
    });

    res.status(201).json({
      success: true,
      message: "category created successfully",
      category,
    });
  } catch (error) {
    console.log(error);
    return res.status(501).json({
      success: false,
      message: "error in create-category-controller",
      error,
    });
  }
};

// Update categroy controller

export const updateCategoryController = async (req, res) => {
  try {
    const { name } = req.body;
    const { id } = req.params;
    const category = await Category.findByIdAndUpdate(
      id,
      { name, slug: slugify(name) },
      { new: true }
    );
    res.status(200).json({
      success: true,
      message: "Category Updated Successfully",
      category,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      error,
    });
  }
};

// All Category

export const allCategoryController = async (req, res) => {
  try {
    const category = await Category.find({});

    res.status(200).json({
      success: true,
      category,
      message: "All categrories fetched",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      error,
    });
  }
};

//Single Category

export const singleCategoryController = async (req, res) => {
  try {
    const category = await Category.findOne({ slug: req.params.slug });
    res.status(200).json({
      success: true,
      message: "Get single category successfull",
      category,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      error,
      message: "error while getting category",
    });
  }
};

// delete a category

export const deleteCategoryController = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "category deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      error,
      message: "issue in deletion",
    });
  }
};
