import { Text, View, TouchableOpacity } from 'react-native';
import casca from '../css/estilo';

import FontAwesome from '@expo/vector-icons/FontAwesome';


export default function Home({ navigation }) {


  return (

   
    <View style={casca.container}>

     
      <Text>Home</Text>

     
      <TouchableOpacity onPress={() => navigation.navigate('P1')}>

       
        <FontAwesome name="play" size={24} color="black" />

   
      </TouchableOpacity>

 
    </View>

  ); 
}
