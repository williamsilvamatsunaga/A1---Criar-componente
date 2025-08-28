import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ReactBotao from './componentes/ReactBotao';
import Contador from './componentes/Contador';
import Saudacao from './componentes/Saudacao';
import Espelho from './componentes/Espelho';

export default function App() {
  return (
    <View style={styles.container}>
      <Espelho placeholder="Digite algo aqui..." />
      <StatusBar style="auto" />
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
