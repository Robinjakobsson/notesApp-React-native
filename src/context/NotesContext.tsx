import { createContext, ReactNode, useEffect, useState } from "react";
import type { Note } from "../types/Note";
import AsyncStorage from "@react-native-async-storage/async-storage";



type NotesContextType = {
    notes: Note[];
    addNote: (note: Note) => void;
    deleteNote: (noteid: number) => void
    editNote: (noteId: number, newContent: string) => void
}


export const NotesContext = createContext<NotesContextType | undefined>(undefined);


export const NotesProvider = ({children}: {children: ReactNode}) => {

    
    const [loading, setLoading] = useState<Boolean>(true);
    const [notes, setNotes] = useState<Note[]>([]);

    const storeData = async () => {
        try {
            const jsonNotes = JSON.stringify(notes)
            await AsyncStorage.setItem('notes', jsonNotes)
            console.log("Saved")
        } catch (e) {
            console.error('Error saving notes: ', e)
        }
    }

    const getData = async () => {
        try {
            const value = await AsyncStorage.getItem('notes');
            if (value !== null) {
                setNotes(JSON.parse(value))
                console.log("Fetched")
            }
        } catch (e) {
            console.error("Error fetching notes:", e)
        }
        setLoading(false);
    }
 
    useEffect(() => {
        getData();
    }, [])

    useEffect(() => {
        if(!loading) storeData();
    }, [notes])

    const addNote = (note: Note) => {
        setNotes(prev => [...prev, note]); 
};
    
    const deleteNote = (noteId: number) => {
        setNotes(prev => prev.filter(note => note.id !== noteId));
    };

    const editNote = (noteId: number, newContent: string) => {
        setNotes(prev => prev.map(note => note.id === noteId ? 
            {...note, content : newContent } : note
        ))
       }
    

    return (
    <NotesContext.Provider value={{notes,addNote,deleteNote,editNote}}>
        {children}
    </NotesContext.Provider>
    )
}
