import { StyleSheet, Text, View } from 'react-native'
import { useContext, useEffect, useState } from 'react'
import React from 'react'
import { RouteProp } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/RootStackParamList'
import HeaderRightEditButton from '../components/HeaderRightEditButton'
import EditContentPopup from '../components/EditContentPopup'
import { NotesContext } from '../context/NotesContext'

type NoteDetailsRouteProp = RouteProp<RootStackParamList, 'NoteDetailScreen'>;

type Props = {
  route: NoteDetailsRouteProp
  navigation: NativeStackNavigationProp<RootStackParamList, 'NoteDetailScreen'>;
}

const NoteDetailScreen = ({route, navigation}: Props) => {
  const {note} = route.params
  const [visible, setVisible] = useState(false)
  const {notes} = useContext(NotesContext)!;
  const currentNote = notes.find(n => n.id === note.id)
  if (!currentNote) return <Text>Note not found</Text>;

  useEffect(() => {
    navigation.setOptions({
      title: note.title,
      headerRight: () => (
        <HeaderRightEditButton setVisible={setVisible}/>
      )
    })
  }, [navigation, note.title])


  return (
    <View style={styles.container}>
      <Text style={styles.contentText}>{currentNote.content}</Text>
    

    <EditContentPopup 
      onClose={() => setVisible(false)}
      visible={visible}
      id={note.id}
      
    />
      </View>
  )
}

export default NoteDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  contentText: {
    flex: 1,
    alignItems: 'center',
  }
})