import { StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/RootStackParamList';
import { Ionicons } from '@expo/vector-icons';

const HeaderRightButton = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('AddNoteScreen')}
      style={styles.button}
      activeOpacity={0.6}
      >
      <Ionicons name='add' size={28} />
    </TouchableOpacity>
  );
};

export default HeaderRightButton;

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});