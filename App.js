import { StyleSheet, Text, Button, View, Image, Alert } from 'react-native';
import * as Linking from 'expo-linking';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export default function App() {
  const [foto, setFoto] = useState(null);

  function enviarEmail(){
    const destinatario = 'help@socorroti.com';
    const assunto = 'Ajuda com Impressora';
    const mensagem = 'A minha impressora não liga, preciso de ajuda.';

    Linking.openURL(`mailto:${destinatario}?subject=${assunto}&body=${mensagem}`); 
  }

  function enviarSMS(){
    const destinatario = '+5521987654321';
    const mensagem = 'Chopp na sexta-feira';

    Linking.openURL(`sms:${destinatario}?body=${mensagem}`);
  }

  function enviarWhatsApp(){
    const destinatario = '+5521987654321';
    const mensagem = 'Chopp na sexta-feira';
    Linking.openURL(`whatsapp://send?text=${mensagem}&phone=${destinatario}`);
  }

  async function tirarFoto(){
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if(permissao.granted === false){
      Alert.alert('Permissão necessária.', 'É necessário permissão a camera');
      return;
    }else{
      const resultado = await ImagePicker.launchCameraAsync({
        allowsEditing : true,
        aspect : [4,3],
        quality : 1,
      });

      if(!resultado.canceled){
        //Captura a localização da foto no aparelho
        setFoto(resultado.assets[0].uri);
      }
    }
  }

  async function abrirGaleria(){
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if(permissao.granted === false){
      Alert.alert('Permissão necessária.', 'É necessário permissão a camera');
      return;
    }else{
      const resultado = await ImagePicker.launchImageLibraryAsync({
        allowsEditing : true,
        aspect : [4,3],
        quality : 1,
      });

      if(!resultado.canceled){
        //Captura a localização da foto no aparelho
        setFoto(resultado.assets[0].uri);
      }
    }
  }

  return (
    <View style={styles.container}>
      <Button title='Enviar E-mail' onPress={enviarEmail}/>
      <Button title='Enviar SMS' onPress={enviarSMS} />
      <Button title='Enviar Whatsapp' onPress={enviarWhatsApp} />
      <Button title='Tirar Foto' onPress={tirarFoto} />
      <Button title='Abrir Galeria' onPress={abrirGaleria} />

      <Image source={{uri : foto}} style={{width: 300, height: 300}}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
