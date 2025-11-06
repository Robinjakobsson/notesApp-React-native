import { NavigationContainer, useNavigation } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import NotesScreen from "./screens/NotesScreen"
import NoteDetailScreen from "./screens/NoteDetailScreen"
import { View} from "react-native"
import AddNoteScreen from "./screens/AddNoteScreen"
import { RootStackParamList } from "./types/RootStackParamList"
import HeaderRightButton from "./components/HeaderRightButton"
import { NotesProvider } from "./context/NotesContext"



const Stack = createNativeStackNavigator<RootStackParamList>()

export default function App() {



  return (
    <NotesProvider>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="NotesScreen">
        <Stack.Screen
            name='NotesScreen'
            component={NotesScreen}
            options={({
              title: "Notes",
              headerRight: () => (
              <View style={{height: '100%', marginLeft: 3}}>
              <HeaderRightButton/>
              </View>),
            })} 
            />

        <Stack.Screen 
          name="NoteDetailScreen"
          component={NoteDetailScreen}
          options={{
            title: "Details",
            headerShown: true}}
        />

        <Stack.Screen 
          name="AddNoteScreen"
          component={AddNoteScreen}
          options={{
            headerShown: false,
            presentation: 'modal'
          }}
        
        />

      </Stack.Navigator>
    </NavigationContainer>
    </NotesProvider>
  )
}

