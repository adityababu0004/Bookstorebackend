import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

//  Create Book Category
export const createBookCategory = async (req, res) => {
  try {
    const { mainTitle, mainDescription, subItems } = req.body;

    const category = await prisma.bookCategory.create({
      data: { mainTitle, mainDescription, subItems },
    });

    res.status(201).json({ success: true, category, message: "Book category created successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get All Book Categories
export const getBookCategories = async (req, res) => {
  try {
    const categories = await prisma.bookCategory.findMany();
    res.status(200).json({ success: true, categories, message: "Book categories retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get Single Book Category by ID
export const getBookCategory = async (req, res) => {
  try {
    const category = await prisma.bookCategory.findUnique({
      where: { id: req.params.id },
    });

    if (!category)
      return res.status(404).json({ success: false, message: "Book category not found" });

    res.status(200).json({ success: true, category, message: "Book category retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Update Book Category
export const updateBookCategory = async (req, res) => {
  try {
    const { mainTitle, mainDescription, subItems } = req.body;

    const category = await prisma.bookCategory.update({
      where: { id: req.params.id },
      data: { mainTitle, mainDescription, subItems },
    });

    res.status(200).json({ success: true, category, message: "Book category updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Delete Book Category
export const deleteBookCategory = async (req, res) => {
  try {
    await prisma.bookCategory.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Book category deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
