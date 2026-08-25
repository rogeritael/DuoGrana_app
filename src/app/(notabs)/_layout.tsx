import { Colors } from '@/constants/Colors';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

export default function NoTabs() {

  return (
    <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.dark,
          },
          headerTintColor: Colors.pastel,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="addExpenseScreen" options={{title: 'Adicionar Despesa'}}/>
      <Stack.Screen name="AddHomemateScreen" options={{title: 'Adicionar Parceiro'}}/>
      <Stack.Screen name="HousemateScreen" options={{title: 'Gerenciar Parceiro'}}/>
      <Stack.Screen name="WagesScreen" options={{title: 'Renda'}}/>
      <Stack.Screen name="HousemateUpdateScreen" options={{title: 'Atualizar Parceiro'}}/>
      <Stack.Screen name="faq" options={{title: 'FAQ: Perguntas e Respostas'}}/>
      <Stack.Screen name="servicesTerms" options={{title: 'Termos de Serviço'}}/>
      <Stack.Screen name="userPolitics" options={{title: 'Políticas de Usuário'}}/>
      <Stack.Screen name="ExpenseScreen" options={{ title: "Despesa", headerShown: false}}/>
      <Stack.Screen name="UpdateWageScreen" options={{ title: 'Atualizar Renda' }}/>
    </Stack>
  );
}