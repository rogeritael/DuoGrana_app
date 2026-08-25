import { Colors } from "@/constants/Colors";
import { ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function UserPolitics(){

  return (
    <SafeAreaView style={{ backgroundColor: Colors.dark }}>
    <ScrollView contentContainerStyle={styles.container}>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
            O DuoGrana valoriza a sua privacidade e se compromete a proteger as informações fornecidas pelos usuários. Esta Política de Privacidade descreve como os dados são tratados ao utilizar o aplicativo.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O DuoGrana coleta apenas as informações necessárias para o funcionamento do aplicativo, como renda informada pelos usuários, despesas cadastradas e outros dados inseridos manualmente com o objetivo de realizar os cálculos e organizar as finanças. O aplicativo não coleta dados sensíveis automaticamente sem o consentimento do usuário.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          As informações fornecidas são utilizadas exclusivamente para permitir o funcionamento do aplicativo, incluindo o cálculo proporcional das despesas, exibição dos resultados e melhoria da experiência de uso. O DuoGrana não utiliza os dados dos usuários para fins comerciais ou publicitários.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          Os dados inseridos podem ser armazenados localmente no dispositivo do usuário e, futuramente, poderão ser armazenados em serviços de terceiros caso haja implementação de funcionalidades como sincronização. O usuário é responsável pelas informações que insere no aplicativo.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O DuoGrana não compartilha dados pessoais com terceiros, exceto quando necessário para cumprimento de obrigações legais ou para o funcionamento técnico do aplicativo, quando aplicável.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          São adotadas medidas razoáveis para proteger as informações dos usuários, porém nenhum sistema é completamente seguro, e não é possível garantir segurança absoluta.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O usuário pode editar ou excluir seus dados diretamente no aplicativo e pode deixar de utilizá-lo a qualquer momento.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          Esta Política de Privacidade pode ser atualizada periodicamente, sendo recomendável a revisão desta página com frequência.
        </Text>
    </ScrollView>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    alignItems: 'center',
    padding: 20,
  },
});