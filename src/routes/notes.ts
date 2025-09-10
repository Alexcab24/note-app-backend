import { Router } from "express";
import { getAllNotesController, getNoteByIdController, createNoteController, updateNoteController, deleteNoteController } from "../controllers/notesController.js";

const router = Router();

router.get("/", getAllNotesController);
router.get("/:id", getNoteByIdController);
router.post("/", createNoteController);
router.put("/:id", updateNoteController);
router.delete("/:id", deleteNoteController);



export default router