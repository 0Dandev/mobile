import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';

const Stack = createNativeStackNavigator();

// 1. Definição das cores do tema
const theme = {
  darkBg: '#0a0a1a',
  textColor: '#f0f0f0',
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        // 2. Aplicar o estilo no Navegador
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.darkBg, // Cor de fundo do cabeçalho
          },
          headerTintColor: theme.textColor, // Cor do texto (e botão "voltar")
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Página Inicial' }} 
        />
        
        <Stack.Screen 
          name="Details" 
          component={DetailsScreen} 
          options={{ title: 'Detalhes do Produto' }} 
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}