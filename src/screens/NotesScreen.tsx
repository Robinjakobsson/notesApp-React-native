import { StyleSheet,  View, FlatList } from 'react-native'
import React, { useContext } from 'react'
import NoteItem from '../components/NoteItem'
import { NotesContext } from '../context/NotesContext'


const NotesScreen = () => {

  const notesCtx = useContext(NotesContext);

  if (!notesCtx) return null;

  const {notes, deleteNote} = notesCtx


  return (
    <View style={styles.container}>
      <FlatList 
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
            <NoteItem item={item} />
        )}
        />
    </View>
  )
}

export default NotesScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center'
    },
    SafeAreaView: {
        flex : 1
    }
})