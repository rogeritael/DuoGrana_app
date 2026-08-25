import { Colors } from "@/constants/Colors";
import Toast from "@/src/components/Toast";
import { formatCentsToBRL } from "@/src/helpers/currency";
import { useUser } from "@/src/hooks/useUser";
import userStore from "@/src/store/userStore";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HousemateScreen(){
  const { deleteHousemate } = useUser()
  const { housemate } = userStore()
 
  async function handleDelete(){
    if(!housemate) return
    await deleteHousemate({housemateId: housemate.id})
    router.push('/(tabs)/home')
  }

  return (
    <View style={[{ flex: 1, backgroundColor: Colors.dark }, !housemate && {alignItems: 'center',justifyContent: 'center'}]}>
      <Toast />
      {
        housemate ?
          <SafeAreaView style={styles.container}>
          <View style={styles.inner}>
            <Text style={styles.name}>{housemate?.name}</Text>
            <View style={styles.wageBox}>
              <Text style={styles.wageLabel}>Receita</Text>
              <Text style={styles.wageValue}>{formatCentsToBRL(housemate?.wage)}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 20 }}>
            <TouchableOpacity style={styles.button} onPress={() => router.push('/(notabs)/HousemateUpdateScreen')}><Text style={{ fontWeight: '500' }}>Editar</Text></TouchableOpacity>
            <TouchableOpacity style={styles.deleteButtonContainer} onPress={handleDelete}><MaterialIcons name="delete-outline" size={24} color="black" /></TouchableOpacity>
          </View>
          </SafeAreaView>
        :
          <TouchableOpacity onPress={() => router.push('/(notabs)/AddHomemateScreen')}>
            <Text style={{ color: Colors.paper, fontSize: 16, textAlign: 'center' }}>Nenhum parceiro adicionando ainda</Text>
            <Text style={{ color: Colors.grass, fontSize: 16, textAlign: 'center' }}>Criar agora</Text>
          </TouchableOpacity>
        }
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    flex: 1,
    padding: 30
  },
  inner: {
    flex: 1,
    paddingTop: 60
  },
  name: {
    color: Colors.pastel,
    textAlign: 'center',
    marginBottom: 14,
    fontSize: 16
  },
  buttonsContainer: {
    gap: 12
  },
  button: {
    flex: 1,
    backgroundColor: Colors.grass,
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonContainer: {
    backgroundColor: Colors.pastel,
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center'
  },
  wageBox: {
    backgroundColor: Colors.light_dark,
    borderRadius: 12,
  },
  wageLabel: {
    color: Colors.paper,
    paddingHorizontal: 16,
    paddingVertical: 18,
    fontSize: 16
  },
  wageValue: {
    color: Colors.pastel,
    fontSize: 28,
    paddingTop: 14,
    paddingBottom: 80,
    textAlign: 'center'
  },
});