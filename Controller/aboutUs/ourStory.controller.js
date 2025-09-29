import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

//  Create Our Story
export const createAboutStory = async (req, res) => {
  try {
    const { title, content } = req.body;

    const story = await prisma.ourStory.create({
      data: { title, content },
    });

    res.status(201).json({
      success: true,
      story,
      message: "Our Story created successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get All Stories
export const getAboutStories = async (req, res) => {
  try {
    const stories = await prisma.ourStory.findMany();
    res.status(200).json({
      success: true,
      stories,
      message: "Stories retrieved successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get Single Story by ID
export const getAboutStory = async (req, res) => {
  try {
    const story = await prisma.ourStory.findUnique({
      where: { id: req.params.id },
    });

    if (!story) {
      return res.status(404).json({ success: false, message: "Story not found" });
    }

    res.status(200).json({
      success: true,
      story,
      message: "Story retrieved successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Update Story
export const updateAboutStory = async (req, res) => {
  try {
    const { title, content } = req.body;

    const story = await prisma.ourStory.update({
      where: { id: req.params.id },
      data: { title, content },
    });

    res.status(200).json({
      success: true,
      story,
      message: "Story updated successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Delete Story
export const deleteAboutStory = async (req, res) => {
  try {
    await prisma.ourStory.delete({ where: { id: req.params.id } });
    res.status(200).json({
      success: true,
      message: "Story deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
