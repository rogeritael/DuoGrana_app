import { Colors } from "@/constants/Colors";
import OverviewFigure from "@/src/components/OverviewFigure";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Overview(){
  return (
    <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Overview de Despesas</Text>
      <OverviewFigure />
    </SafeAreaView>
  )
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: Colors.dark,
    justifyContent: 'center'
  },
  title: {
    color: Colors.pastel,
    marginBottom: 50,
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold'
  },
});