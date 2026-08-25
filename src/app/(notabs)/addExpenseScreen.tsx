import { Colors } from "@/constants/Colors";
import { parseCurrencyToCents } from "@/src/helpers/currency";
import { useExpenses } from "@/src/hooks/useExpenses";
import toastStore from "@/src/store/toastStore";
import Feather from '@expo/vector-icons/Feather';
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Categories(){
  const [value, setValue] = useState<string>('')
  const [title, setTitle] = useState<string>('')
  const { createExpense } = useExpenses()
  const [loading, setLoading] = useState<boolean>(false)
  const { message, setMessage } = toastStore()

  async function handleSubmit(){
    setLoading(true)
    const convertedValue = parseCurrencyToCents(value)
    const formattedTitle = title.trim()

    if(value.length <= 0 || title.length <= 0){
      return
    }

    await createExpense({name: formattedTitle, value: convertedValue})

    setValue('')
    setTitle('')
    setLoading(false)
    router.push('/(tabs)/home')
  }

  const isFormValid =
    title.trim().length > 0 &&
    parseCurrencyToCents(value) > 0

  const isDisabled = loading || !isFormValid
  
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={80}
      >
        <Text style={styles.text}>Nome da despesa</Text>
        <TextInput style={styles.input} placeholderTextColor={Colors.paper} placeholder="O que você precisa pagar?" value={title} onChangeText={setTitle}/>
        
        <Text style={styles.text}>Valor da despesa</Text>
        <View style={styles.valueContainer}>
          <TextInput keyboardType="numeric" style={[styles.input, { fontSize: 28}]} placeholderTextColor={Colors.paper} placeholder="R$ 28,98" value={value} onChangeText={setValue}/>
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
    marginTop: 40
  },
  valueContainer: {
    marginTop: 40,
    backgroundColor: Colors.light_dark,
    width: '100%',
    height: 144,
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
    marginBottom: -28,
    textAlign: 'center'
  }
});