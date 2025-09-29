// import { PrismaClient } from "@prisma/client";
// const prisma = new PrismaClient();

// // Create benefit
// export const createReadingBenefit = async (req, res) => {
//   try {
//     const { mainHeading, mainDescription, subHeading, subDescription } = req.body;

//     const benefit = await prisma.readingBenefit.create({
//       data: { mainHeading, mainDescription, subHeading, subDescription },
//     });

//     res.status(201).json({ success: true, benefit, message: "Reading benefit created successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get all benefits
// export const getReadingBenefits = async (req, res) => {
//   try {
//     const benefits = await prisma.readingBenefit.findMany();
//     res.status(200).json({ success: true, benefits, message: "Reading benefits retrieved successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Get single benefit
// export const getReadingBenefit = async (req, res) => {
//   try {
//     const benefit = await prisma.readingBenefit.findUnique({
//       where: { id: req.params.id },
//     });

//     if (!benefit) return res.status(404).json({ success: false, message: "Benefit not found" });

//     res.status(200).json({ success: true, benefit, message: "Benefit retrieved successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Update benefit
// export const updateReadingBenefit = async (req, res) => {
//   try {
//     const { mainHeading, mainDescription, subHeading, subDescription } = req.body;

//     const benefit = await prisma.readingBenefit.update({
//       where: { id: req.params.id },
//       data: { mainHeading, mainDescription, subHeading, subDescription },
//     });

//     res.status(200).json({ success: true, benefit, message: "Benefit updated successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // Delete benefit
// export const deleteReadingBenefit = async (req, res) => {
//   try {
//     await prisma.readingBenefit.delete({ where: { id: req.params.id } });
//     res.status(200).json({ success: true, message: "Benefit deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// 1️⃣ Create Reading Benefit
export const createReadingBenefit = async (req, res) => {
  try {
    const { mainHeading, mainDescription, subBenefits } = req.body;

    const benefit = await prisma.readingBenefit.create({
      data: {
        mainHeading,
        mainDescription,
        subBenefits, // array of {subHeading, subDescription}
      },
    });

    res.status(201).json({ success: true, benefit, message: "Reading benefit created successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 2️⃣ Get All Reading Benefits
export const getReadingBenefits = async (req, res) => {
  try {
    const benefits = await prisma.readingBenefit.findMany();
    res.status(200).json({ success: true, benefits, message: "Reading benefits retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 3️⃣ Get Single Reading Benefit by ID
export const getReadingBenefit = async (req, res) => {
  try {
    const benefit = await prisma.readingBenefit.findUnique({
      where: { id: req.params.id },
    });

    if (!benefit) return res.status(404).json({ success: false, message: "Reading benefit not found" });

    res.status(200).json({ success: true, benefit, message: "Reading benefit retrieved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 4️⃣ Update Reading Benefit
export const updateReadingBenefit = async (req, res) => {
  try {
    const { mainHeading, mainDescription, subBenefits } = req.body;

    const benefit = await prisma.readingBenefit.update({
      where: { id: req.params.id },
      data: {
        mainHeading,
        mainDescription,
        subBenefits, // overwrite with new array
      },
    });

    res.status(200).json({ success: true, benefit, message: "Reading benefit updated successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 5️⃣ Delete Reading Benefit
export const deleteReadingBenefit = async (req, res) => {
  try {
    await prisma.readingBenefit.delete({ where: { id: req.params.id } });
    res.status(200).json({ success: true, message: "Reading benefit deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
