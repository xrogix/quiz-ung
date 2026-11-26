import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta6({route, navigation}) {

  const[pontuacao6,setPontuacao6] = useState(route.params?.pontuacao5 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='d'){
        setPontuacao6(pontuacao6+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 6</Text>
        <Text style={casca.pergunta}>Iphone é um celular de qual empresa ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="Microsoft" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Amazon" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Google" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Apple" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="NDA" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao6}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('P7', { pontuacao6 })}
          />
        </View>
      </View>
    </View>
  );
}