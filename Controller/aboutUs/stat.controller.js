

import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


export const getStats = async (req, res) => {
  try {
    const stats = await prisma.stat.findMany();
    res.status(200).json({ success: true, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single stat
export const getStat = async (req, res) => {
    console.log("Requested ID:", req.params.id);
  try {
     console.log("Requested ID:", req.params.id);
    const stat = await prisma.stat.findUnique({ where: { id: req.params.id } });
    if (!stat) return res.status(404).json({ success: false, message: "Stat not found" });
    res.status(200).json({ success: true, stat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create stat
export const createStat = async (req, res) => {
  try {
    const { number, label } = req.body;
    if (!number || !label) return res.status(400).json({ success: false, message: "All fields required" });

    const stat = await prisma.stat.create({ data: { number, label } });
    res.status(201).json({ success: true, stat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update stat
export const updateStat = async (req, res) => {
  try {
    const { number, label } = req.body;
    const stat = await prisma.stat.update({
      where: { id: req.params.id },
      data: { number, label }
    });
    res.status(200).json({ success: true, stat });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete stat
export const deleteStat = async (req, res) => {
  try {
    await prisma.stat.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Stat deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};