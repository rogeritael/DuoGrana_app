import { Colors } from "@/constants/Colors";
import { formatCentsToBRL } from "@/src/helpers/currency";
import { useUser } from "@/src/hooks/useUser";
import userStore from "@/src/store/userStore";
import { router } from 'expo-router';
import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExpenseScreen(){
  const [value, setValue] = useState<string>('')
  const [name, setName] = useState<string>('')
  const { housemate } = userStore()
  const { updateHousemate } = useUser()


  useEffect(() => {
    if(!housemate) return
    
    setName(housemate.name)
    setValue(housemate.wage.toString())
  }, [])

  async function handleUpdate(){
    console.log(name+' '+value)
    if(!housemate) return

    const updated = {
        id: housemate.id,
        name: name,
        wage: Number(value)
    }

    await updateHousemate(updated)
    router.push('/(notabs)/HousemateScreen')
  }
  
  return (
    <View style={styles.container}>
        <SafeAreaView style={styles.innerContainer}>
            <Text style={styles.title}>{housemate?.name}</Text>
            <View>
              <Text style={styles.label}>Nome</Text>
              <TextInput style={styles.input} placeholder={housemate?.name} placeholderTextColor={Colors.paper} value={name} onChangeText={setName}/>
              <Text style={styles.label}>Receita</Text>
              <TextInput keyboardType="numeric" style={styles.input} placeholder={formatCentsToBRL(housemate?.wage || 0)} placeholderTextColor={Colors.paper} value={formatCentsToBRL(Number(value)).toString().replace('R$','')} onChangeText={(text) => {
    const onlyNumbers = text.replace(/\D/g, '')
    setValue(onlyNumbers)
  }}/>
            </View>
            <View style={{ flexDirection: 'row', gap: 20 }}>
                <TouchableOpacity style={styles.button} onPress={handleUpdate}><Text style={{ fontWeight: '500' }}>Atualizar</Text></TouchableOpacity>
            </View>
        </SafeAreaView>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    flex: 1,
    width: '100%'
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 30,
    borderWidth: 1
  },
  label: {
    color: Colors.pastel,
    marginTop: 28,
    fontSize: 16,
    fontWeight: '500'
  },
  input: {
    color: Colors.paper,
    fontSize: 16,
    borderBottomColor: '#2d2d2d',
    borderBottomWidth: 0.25
  },
  title: {
    color: Colors.pastel,
    fontSize: 24,
    textAlign: 'center'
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
    iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light_dark,
    marginHorizontal: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
  },
});