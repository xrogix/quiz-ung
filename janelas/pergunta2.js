import {Text, View,Button } from 'react-native';
import{useState} from 'react';
import {RadioButton} from 'react-native-paper';

import casca from '../css/estilo';
import FontAwesome from '@expo/vector-icons/FontAwesome';
export default function Pergunta2({route, navigation}) {

  const[pontuacao2,setPontuacao2] = useState(route.params?.pontuacao1 || 0);
  const[respondido,SetRespondido] = useState(false);
  const[respostaSelecionada, SetRespostaSelecionada] = useState("");
 
  function VerificarResposta(value){
    SetRespostaSelecionada(value)
    if(value==='b'){
        setPontuacao2(pontuacao2+1);
    }
    SetRespondido(true)
 }

  return (
    <View style={casca.container}>
      {/* Cartão branco centralizado */}
      <View style={casca.card}>
        <Text style={casca.titulo}>Pergunta 2</Text>
        <Text style={casca.pergunta}>Windows é um ?</Text>

        <RadioButton.Group
          value={respostaSelecionada}
          onValueChange={value => VerificarResposta(value)}
        >
          <RadioButton.Item style={casca.opcaoItem} label="Hardware" value="a" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Software" value="b" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Componente" value="c" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="Android" value="d" position="leading" disabled={respondido} />
          <RadioButton.Item style={casca.opcaoItem} label="NDA" value="e" position="leading" disabled={respondido} />
        </RadioButton.Group>

        <Text style={casca.pontuacao}>Pontuação: {pontuacao2}</Text>

        <View style={casca.botaoContainer}>
          <Button
            title='Avançar'
            color="#6200ee"
            onPress={() => navigation.navigate('P3', { pontuacao2 })}
          />
        </View>
      </View>
    </View>
  );
}