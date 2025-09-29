import express from "express";
import { dynamicMultipleUpload } from "../../Middleware/multer.js"; 
import { createFrontend, updateFrontend,deleteFrontend,getFrontendById} from "../../Controller/frontend/frontend.js";
import frontendValidator from "../../Middleware/Validators/frontendValidator.js";

const frontendrouter = express.Router();

// Define multiple fields you want to upload
const fileFields = [
  { name: "headerImages", maxCount: 5 }, // allow up to 5 header images
 
];

frontendrouter.get("/:id", getFrontendById);
frontendrouter.post("/create", dynamicMultipleUpload("frontend", fileFields), frontendValidator, createFrontend);
frontendrouter.put("/update/:id", dynamicMultipleUpload("frontend", [{ name: "headerImage", maxCount: 1 }]), updateFrontend);

frontendrouter.delete("/delete/:id", deleteFrontend);

export default frontendrouter;
