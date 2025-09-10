import prisma from "../../prisma/client.js";



//get de todas las notas
export const getAllNotes = async () => {
    return await prisma.note.findMany()
}

//get de una nota por id
export const getNoteById = async (id: number) => {
    return await prisma.note.findUnique({
        where: {
            id
        }
    })
}

//create de una nota
export const createNote = async (data: { title: string, content: string }) => {

    return await prisma.note.create({ data })
}

//update de una nota
export const updateNote = async (id: number, data: { title: string, content: string }) => {
    return await prisma.note.update({
        where: { id },
        data
    })
}

//delete de una nota
export const deleteNote = async (id: number) => {
    return await prisma.note.delete({ where: { id } })
}