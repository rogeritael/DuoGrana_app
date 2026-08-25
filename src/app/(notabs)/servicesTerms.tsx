import { Colors } from "@/constants/Colors";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function ServicesTerms(){

  return (
    <ScrollView contentContainerStyle={styles.container}>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          Ao utilizar o aplicativo DuoGrana, você concorda com os presentes Termos de Serviço. Caso não concorde com qualquer parte destes termos, recomenda-se não utilizar o aplicativo.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O DuoGrana é uma ferramenta destinada à organização e divisão de despesas de forma proporcional entre usuários, com base nas informações inseridas manualmente, como renda e gastos. O aplicativo tem caráter exclusivamente informativo e de apoio à organização financeira, não configurando aconselhamento financeiro, contábil ou jurídico.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O usuário é responsável por fornecer informações corretas e atualizadas para que os cálculos realizados pelo aplicativo sejam precisos. O DuoGrana não se responsabiliza por decisões tomadas com base nos resultados apresentados, sendo o uso das informações de total responsabilidade do usuário.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O DuoGrana pode passar por atualizações, modificações ou descontinuação de funcionalidades a qualquer momento, sem aviso prévio, com o objetivo de melhorar a experiência do usuário ou adequar-se a novas necessidades.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          Embora sejam adotadas boas práticas de desenvolvimento, não há garantia de que o aplicativo estará disponível de forma ininterrupta ou livre de erros. O DuoGrana não se responsabiliza por eventuais falhas, indisponibilidades ou perdas de dados.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          O usuário pode deixar de utilizar o aplicativo a qualquer momento, sem necessidade de aviso prévio.
        </Text>
        <Text style={{ color: Colors.pastel, marginBottom: 8}}>
          Estes Termos de Serviço podem ser atualizados periodicamente, sendo recomendável a revisão desta página com frequência.
        </Text>
    </ScrollView>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    flex: 1,
    alignItems: 'center',
    padding: 20,
    paddingBottom:60
  },
});