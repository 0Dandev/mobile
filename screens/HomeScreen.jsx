import React from 'react';
// Importa os componentes necessários
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

// 1. Definição das cores do tema (igual ao App.js)
const theme = {
  darkBg: '#0a0a1a',
  cardBg: '#1a1a2e',
  textColor: '#f0f0f0',
  electricBlue: '#00f5ff',
};

function HomeScreen({ navigation }) {
  return (
    // 2. Container principal com a cor de fundo escura
    <View style={styles.container}>
      {/* Coloca o texto da barra de status (hora, bateria) em branco */}
      <StatusBar barStyle="light-content" />

      {/* 3. Card de conteúdo (simulando o card do site) */}
      <View style={styles.contentCard}>
        <Text style={styles.title}>Bem-vindo!</Text>
        <Text style={styles.text}>Pressione o botão para ver os detalhes do produto em destaque.</Text>
        
        {/* 4. Botão customizado (TouchableOpacity) */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Details')}
        >
          <Text style={styles.buttonText}>Ir para Detalhes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// 5. Objeto StyleSheet com os estilos "Black November"
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa a tela inteira
    backgroundColor: theme.darkBg, // Fundo azul-escuro
    alignItems: 'center', // Centraliza horizontalmente
    justifyContent: 'center', // Centraliza verticalmente
    padding: 20,
  },
  contentCard: {
    width: '100%', // Ocupa 100% da largura
    backgroundColor: theme.cardBg, // Fundo do card
    borderRadius: 10,
    padding: 25,
    alignItems: 'center',
    // Sombra (glow) neon - Note: sombra no iOS é diferente do Android
    shadowColor: theme.electricBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10, // Necessário para sombra no Android
    borderWidth: 1,
    borderColor: theme.electricBlue,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.textColor,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  text: {
    fontSize: 16,
    color: theme.textColor,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'transparent', // Fundo transparente
    borderColor: theme.electricBlue, // Borda neon
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 10, // Espaço interno vertical
    paddingHorizontal: 20, // Espaço interno horizontal
  },
  buttonText: {
    color: theme.electricBlue,
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default HomeScreen;