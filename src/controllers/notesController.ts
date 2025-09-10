import type { Request, Response } from "express";
import { getAllNotes, getNoteById, createNote, updateNote, deleteNote } from "../services/notesServices.js";

//get de todas las notas
export const getAllNotesController = async (req: Request, res: Response) => {
    const notes = await getAllNotes();
    res.json(notes);
}

//get de una nota por id
export const getNoteByIdController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const note = await getNoteById(Number(id));
    res.json(note);
}

//create de una nota
export const createNoteController = async (req: Request, res: Response) => {
    const { title, content } = req.body;
    const newNote = await createNote({ title, content });
    res.status(201).json(newNote);
}

export const updateNoteController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { title, content } = req.body;

    const updatedNote = await updateNote(Number(id), { title, content });
    if (!updatedNote) {
        return res.status(404).json({ message: "Note not found" });
    }
    res.json(updatedNote)
}

export const deleteNoteController = async (req: Request, res: Response) => {
    const { id } = req.params
    const deletedNote = await deleteNote(Number(id))
    if (!deletedNote) {
        return res.status(404).json({ message: "Note not found" });
    }
    res.json({ message: "Note deleted successfully" });
}
