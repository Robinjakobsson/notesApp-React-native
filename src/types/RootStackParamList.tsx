import { Note } from "./Note"

export type RootStackParamList = {
    AddNoteScreen: undefined,
    NoteDetailScreen: {note: Note},
    NotesScreen: undefined
}