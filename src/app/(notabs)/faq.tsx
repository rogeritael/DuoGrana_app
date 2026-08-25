import { Colors } from "@/constants/Colors";
import { StyleSheet, Text, View } from "react-native";

export default function FAQ(){

  return (
    <View style={styles.container}>
        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>O que é o DuoGrana?</Text>
          <Text style={{ color: Colors.pastel}}>
            O DuoGrana é um aplicativo que ajuda casais ou parceiros a dividir despesas de forma mais justa, levando em consideração a renda de cada pessoa.
          </Text>
        </View>

        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>Como funciona a divisão das despesas?</Text>
          <Text style={{ color: Colors.pastel}}>
            O app calcula automaticamente quanto cada pessoa deve contribuir com base na proporção do seu salário em relação ao total.
            Quem ganha mais paga uma parte maior, tornando a divisão mais equilibrada.
          </Text>
        </View>

        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>Preciso cadastrar o salário?</Text>
          <Text style={{ color: Colors.pastel}}>
            Sim. O cálculo proporcional só funciona corretamente quando cada pessoa informa sua renda. Esses dados são usados apenas para realizar os cálculos dentro do app.
          </Text>
        </View>
        
        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>O app calcula automaticamente os valores?</Text>
          <Text style={{ color: Colors.pastel}}>
            Sim. Após cadastrar rendas e despesas, o DuoGrana realiza todos os cálculos automaticamente, mostrando quanto cada pessoa deve pagar.
          </Text>
        </View>

        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>O DuoGrana armazena meus dados?</Text>
          <Text style={{ color: Colors.pastel}}>
            Os dados são utilizados apenas para funcionamento do app. Para mais detalhes, consulte nossa Política de Privacidade.
          </Text>
        </View>

        <View style={{ paddingBottom: 16 }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16, marginBottom: 4 }}>Posso usar com mais de duas pessoas?</Text>
          <Text style={{ color: Colors.pastel}}>
            Atualmente, o app foi projetado para uso entre duas pessoas, com foco em divisão proporcional de despesas entre parceiros.
          </Text>
        </View>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
});