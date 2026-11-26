import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta7({route, navigation}) {

  const[pontuacao7,setPontuacao7] = useState(route.params?.pontuacao6 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='a'){
        setPontuacao7(pontuacao7+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 7</Text>
        <Text style={casca.pergunta}>Quantos núcleos tem um processador octacore ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="Oito" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Nove" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Quatro" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Dois" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="NDA" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao7}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('P8', { pontuacao7 })}
          />
        </View>
      </View>
    </View>
  );
}