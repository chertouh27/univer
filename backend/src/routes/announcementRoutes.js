
import { Router } from "express";
import {
  getAllAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
} from "../controllers/announcementController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getAllAnnouncements);               
router.post("/", protect, createAnnouncement);     
router.put("/:id", protect, updateAnnouncement);   
router.delete("/:id", protect, deleteAnnouncement);

export default router;