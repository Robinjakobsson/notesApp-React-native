import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'

type HeaderRightEditButtonProps = {
    setVisible: (value: boolean) => void
}

const HeaderRightEditButton = ({setVisible}: HeaderRightEditButtonProps) => {
   
  return (
    <TouchableOpacity onPress={() => setVisible(true)}>
        <Ionicons style={styles.pen} name='pencil' size={28} />
    </TouchableOpacity>
  )
}

export default HeaderRightEditButton

const styles = StyleSheet.create({
    pen: {
        marginLeft: 5,
    }

})