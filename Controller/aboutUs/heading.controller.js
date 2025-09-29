import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

//  Create About Heading
export const createAboutHeading = async (req, res) => {
  try {
    const { heading, title, description } = req.body;

    if (!heading || !title || !description) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const aboutHeading = await prisma.aboutHeading.create({
      data: { heading, title, description },
    });

    res.status(201).json({ success: true, aboutHeading, message: "About Heading created successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get All About Headings
export const getAboutHeadings = async (req, res) => {
  try {
    const aboutHeadings = await prisma.aboutHeading.findMany();
    res.status(200).json({ success: true, aboutHeadings, message: "About Headings retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get Single About Heading by ID
export const getAboutHeading = async (req, res) => {
  try {
    const aboutHeading = await prisma.aboutHeading.findUnique({
      where: { id: req.params.id },
    });

    if (!aboutHeading) {
      return res.status(404).json({ success: false, message: "About Heading not found" });
    }

    res.status(200).json({ success: true, aboutHeading, message: "About Heading retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Update About Heading
export const updateAboutHeading = async (req, res) => {
  try {
    const { heading, title, description } = req.body;

    const aboutHeading = await prisma.aboutHeading.update({
      where: { id: req.params.id },
      data: { heading, title, description },
    });

    res.status(200).json({ success: true, aboutHeading,message:"About Heading updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Delete About Heading
export const deleteAboutHeading = async (req, res) => {
  try {
    await prisma.aboutHeading.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "About Heading deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
