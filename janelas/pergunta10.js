import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta10({route, navigation}) {

  const[pontuacao10,setPontuacao10] = useState(route.params?.pontuacao9 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='a'){
        setPontuacao10(pontuacao10+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 10</Text>
        <Text style={casca.pergunta}>Qual o último Windows lançado ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="Windows 11" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Windows 98" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Windows XP" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Windows X" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="NDA" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao10}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('RESULTQUIZ', { pontuacao10 })}
          />
        </View>
      </View>
    </View>
  );
}