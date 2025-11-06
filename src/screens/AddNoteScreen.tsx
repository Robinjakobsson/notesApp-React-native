import {  StyleSheet, TextInput,Text, TouchableOpacity, View, Alert } from 'react-native'
import React, { useState, useContext } from 'react'
import { NotesContext } from '../context/NotesContext'


const AddNoteScreen = () => {

 const {addNote, notes} = useContext(NotesContext)!;
 const [title, setTitle] =useState("");
 const [content, setContent] = useState("");


 const handleAdd = () => {
  if (!title || !content) {
    Alert.alert(
      "Missing Fields",
      "Please enter both a title and content before adding."
    );
    return
  }
    const newNote = {
      id: notes.length +1,
      title: title,
      content: content,
      creationDate: Date.now().toString()
    }
    addNote(newNote)
    setTitle("");
    setContent("");
    console.log({newNote}, "Has been added")
 }


  return (
      <View style={styles.modalContainer}>
        <TextInput style={styles.titleTextField} 
        value={title}
        onChangeText={setTitle}
        placeholder='Note title'
        />

        <TextInput style={styles.contentTextField} 
        value={content}
        onChangeText={setContent}
        placeholder='Note Content'
        />

        <TouchableOpacity onPress={handleAdd} style={styles.addButton} >
          <Text style={styles.addButtonText}>Save</Text>
        </TouchableOpacity>
    </View>
  
  )
}

export default AddNoteScreen

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    padding: 20,
  },
  titleTextField: {
    marginTop: 10,
    borderColor: 'black',
    padding: 10,
    borderBottomWidth: 1,
  },
  contentTextField: {
    marginTop: 10,
    borderColor: 'black',
    padding: 10,
    borderBottomWidth: 1,
  },
  addButton: {
    marginTop: 12,
    padding: 10,
    alignItems: 'center',
    backgroundColor: '#007AFF',
    borderRadius: 8,


  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
})