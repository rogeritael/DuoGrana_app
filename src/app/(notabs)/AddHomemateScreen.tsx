import { Colors } from "@/constants/Colors";
import { parseCurrencyToCents } from "@/src/helpers/currency";
import { useUser } from "@/src/hooks/useUser";
import Feather from '@expo/vector-icons/Feather';
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddHomemateScreen(){
  const [name, setName] = useState<string>('')
  const [wage, setWage] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const { createHousemate } = useUser()

  async function handleSubmit(){
    setLoading(true)

    const convertedWage = parseCurrencyToCents(wage)
    const formattedName = name.trim()

    if(wage.length <= 0 || name.length <= 0){
      return
    }

    await createHousemate({name: formattedName, wage: convertedWage})

    setName('')
    setWage('')
    setLoading(false)
    router.push('/(tabs)/home')
  }

  const isFormValid =
    name.trim().length > 0 &&
    parseCurrencyToCents(wage) > 0

  const isDisabled = loading || !isFormValid
  
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <Text style={styles.text}>Nome do parceiro</Text>
        <TextInput style={styles.input} placeholderTextColor={Colors.paper} placeholder="Quem vai dividir as contas com você?" value={name} onChangeText={setName}/>
        
        <Text style={styles.text}>Renda do parceiro</Text>
        <View style={styles.valueContainer}>
          <TextInput keyboardType="numeric" style={[styles.input, { fontSize: 28}]} placeholderTextColor={Colors.paper} placeholder="R$ 3000,00" value={wage} onChangeText={setWage}/>
        </View>
        <TouchableOpacity style={[styles.button, isDisabled && styles.buttonDisabled]} onPress={handleSubmit}>
          { loading ?
              <ActivityIndicator color={Colors.dark} />
            :
              <><Text style={[{ fontSize: 16, fontWeight: '500' }, isDisabled && {color: Colors.paper}]}>Enviar</Text><Feather name="arrow-right" size={14} color={isDisabled ? Colors.paper : Colors.paper} disabled={isFormValid} /></>
          }
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: Colors.dark,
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
  input: {
    color: Colors.pastel,
    height: 60,
    backgroundColor: Colors.light_dark,
    paddingHorizontal: 20,
    fontSize: 16,
    borderRadius: 8,
    width: '100%',
    textAlign: 'center',
  },
  valueContainer: {
    backgroundColor: Colors.light_dark,
    width: '100%',
    height: 144,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  button: {
    backgroundColor: Colors.grass,
    borderRadius: 8,
    padding: 16,
    marginTop: 'auto',
    gap: 4,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row' 
  },
  buttonDisabled: {
    opacity: 0.5,
    pointerEvents: "none",
    backgroundColor: Colors.paper
  },
  text: {
    color: Colors.pastel,
    fontSize: 16,
    marginTop: 40,
    marginBottom: 12,
    textAlign: 'center'
  }
});