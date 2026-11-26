import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta8({route, navigation}) {

  const[pontuacao8,setPontuacao8] = useState(route.params?.pontuacao7 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='a'){
        setPontuacao8(pontuacao8+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 8</Text>
        <Text style={casca.pergunta}>Qual o ideal software para programação ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="IDE (Android Studio, Visual Studio)" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Notepad" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Browser" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Prompt" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="NDA" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao8}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('P9', { pontuacao8 })}
          />
        </View>
      </View>
    </View>
  );
}