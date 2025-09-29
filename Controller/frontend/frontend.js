import { PrismaClient } from '@prisma/client';
import path from 'path';
import fs from 'fs';
const prisma = new PrismaClient();


//get all frontend enties
export const getFrontendById = async (req, res) => {
  try {
    const id = req.params.id.trim(); // trim to remove any extra spaces/newlines

    const frontend = await prisma.frontend.findUnique({ where: { id } });

    if (!frontend) {
      return res.status(404).json({ success: false, message: "Frontend entry not found" });
    }

    res.status(200).json({ success: true, data: frontend });
  } catch (err) {
    console.error("Prisma getFrontendById error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// Create a new frontend entry

export const createFrontend = async (req, res) => {
  try {
    const { companyName, title, description } = req.body;

    if (!companyName || !title) {
      return res.status(400).json({ success: false, message: "Company name and title are required" });
    }

    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({ success: false, message: "image is empty" });
    }

    // Save file paths for Prisma
     const headerImages = req.files.headerImages.map((file) =>
      path.join("headerImages", file.filename)
    );

    // Prepare data for Prisma
    const prismaData = {
      companyName,
      title,
      description,
      headerImages, 
      
    };

    // Save to database
    const newData = await prisma.frontend.create({
      data: prismaData,
    });

    res.status(201).json({ success: true, data: newData });

  } catch (err) {
    console.error("Prisma createFrontend error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// Upate an existing fronted entry
export const updateFrontend = async (req, res) => {
  try {
    const  id  = req.params.id.trim(); 
    
     
    const { companyName, title, description } = req.body;

    // Find existing entry
    const existing = await prisma.frontend.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: "Frontend entry not found" });
    }

    // Existing files
    let headerImages = existing.headerImages || [];

    if (req.files && req.files.headerImages && req.files.headerImages.length > 0) {
      headerImages = req.files.headerImages.map((file) =>
        path.join("headerImages", file.filename)
      );
    }

    // Prepare update data
    const updateData = {
      companyName: companyName || existing.companyName,
      title: title || existing.title,
      description: description || existing.description,
      headerImages,
    };

    // Update in database
    const updated = await prisma.frontend.update({
      where: { id },
      data: updateData,
    });

    res.status(200).json({ success: true, data: updated });

  } catch (err) {
    console.error("Prisma updateFrontend error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};




// Delete a frontend 

export const deleteFrontend = async (req, res) => {
  try {
    const id = req.params.id.trim();

    // ✅ 1. Check if entry exists
    const existing = await prisma.frontend.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: "Frontend entry not found" });
    }

    // ✅ 2. Delete associated local image files
    if (existing.headerImages && existing.headerImages.length > 0) {
      existing.headerImages.forEach((filePath) => {
        const fullPath = path.join(process.cwd(), "uploads", filePath); // adjust if needed
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath); // delete file
        }
      });
    }

    // ✅ 3. Delete from database
    await prisma.frontend.delete({
      where: { id },
    });

    res.status(200).json({ success: true, message: "Frontend entry deleted successfully" });

  } catch (err) {
    console.error("Prisma deleteFrontend error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};



