import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create Service
export const createService = async (req, res) => {
  try {
    const { title, description, subItems } = req.body;

    const service = await prisma.service.create({
      data: { title, description, subItems },
    });

    res.status(201).json({ success: true, service, message: "Service created successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get All Services
export const getAllServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany();
    res.status(200).json({ success: true, services, message: "Services retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get Single Service by ID
export const getServiceById = async (req, res) => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: req.params.id },
    });

    if (!service)
      return res.status(404).json({ success: false, message: "Service not found" });

    res.status(200).json({ success: true, service, message: "Service retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Update Service
export const updateService = async (req, res) => {
  try {
    const { title, description, subItems } = req.body;

    const service = await prisma.service.update({
      where: { id: req.params.id },
      data: { title, description, subItems },
    });

    res.status(200).json({ success: true, service, message: "Service updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Delete Service
export const deleteService = async (req, res) => {
  try {
    await prisma.service.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
