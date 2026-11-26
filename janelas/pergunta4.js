import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta4({route, navigation}) {

  const[pontuacao4,setPontuacao4] = useState(route.params?.pontuacao3 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='e'){
        setPontuacao4(pontuacao4+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 4</Text>
        <Text style={casca.pergunta}>Quantas camadas de arquitetura o Android tem ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="1" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="2" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="3" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="4" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="5" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao4}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('P5', { pontuacao4 })}
          />
        </View>
      </View>
    </View>
  );
}