import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Note } from '../types/Note'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../types/RootStackParamList'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

type NoteItemProps = {
    item: Note;
}

const {width, height} = Dimensions.get('window');

const NoteItem = ({item}: NoteItemProps) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
  return (
    <TouchableOpacity onPress={() => navigation.navigate('NoteDetailScreen', {note: item})}>
    <View style={styles.container}>
      <Text style={styles.titleText}>{item.title}</Text>
      <Text>{new Date(Number(item.creationDate)).toLocaleDateString()}</Text>
    </View>
    </TouchableOpacity>
  )
}

export default NoteItem

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
        flex: 1,
        width: width * 0.95,
        height: height * 0.06,
        borderBottomWidth: 1,
        borderColor: 'gray',
        justifyContent: 'center'

    },
    titleText: {
        fontWeight: 'bold',
        fontSize: 22,
    }
})