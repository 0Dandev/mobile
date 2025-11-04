import React from 'react';
// Importa os componentes necessários
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';

// 1. Definição das cores do tema
const theme = {
  darkBg: '#0a0a1a',
  cardBg: '#1a1a2e',
  textColor: '#f0f0f0',
  electricBlue: '#00f5ff',
  priceColor: '#4caf50', // Cor verde para o preço
};

function DetailsScreen({ navigation }) {
  return (
    // 2. Container principal com a cor de fundo escura
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* 3. Card de conteúdo */}
      <View style={styles.contentCard}>
        <Text style={styles.title}>Notebook Gamer Pro</Text>
        
        <Text style={styles.price}>R$ 7.499,00</Text>
        
        <Text style={styles.description}>
          Notebook com placa de vídeo dedicada RTX 4080 e 32GB de RAM.
        </Text>
        
        {/* 4. Botão customizado (TouchableOpacity) */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Voltar para Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// 5. Objeto StyleSheet com os estilos "Black November"
const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: theme.darkBg, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 20,
  },
  contentCard: {
    width: '100%',
    backgroundColor: theme.cardBg, 
    borderRadius: 10,
    padding: 25,
    // Sombra (glow) neon
    shadowColor: theme.electricBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: theme.electricBlue,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.textColor,
    marginBottom: 5,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.priceColor, // Preço em verde
    textAlign: 'center',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: theme.textColor,
    textAlign: 'center',
    marginBottom: 25,
  },
  button: {
    backgroundColor: 'transparent', 
    borderColor: theme.electricBlue, 
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 10, 
    paddingHorizontal: 20, 
    alignSelf: 'center', // Centraliza o botão
  },
  buttonText: {
    color: theme.electricBlue,
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default DetailsScreen;