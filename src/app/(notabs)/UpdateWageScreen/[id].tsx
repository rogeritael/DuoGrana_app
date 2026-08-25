import { Colors } from "@/constants/Colors";
import { parseCurrencyToCents } from "@/src/helpers/currency";
import { useUser } from "@/src/hooks/useUser";
import userStore from "@/src/store/userStore";
import Feather from '@expo/vector-icons/Feather';
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function UpdateWageScreen(){
  const [value, setValue] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, housemate } = userStore()
  const { updateWage, updateHousemate } = useUser()

  async function handleSubmit(){
    if(!user) return
    setLoading(true)

    const convertedValue = parseCurrencyToCents(value)

    if(value.length <= 0){
      return
    }
    
    if(id === user?.id){
        await updateWage(convertedValue)
        setValue('')
        setLoading(false)
        return router.push('/WagesScreen')
    } 

    if(!housemate) return

    const updated = {
        id: housemate.id,
        name: housemate.name,
        wage: convertedValue
    }

    await updateHousemate(updated)

    setValue('')
    setLoading(false)
    router.push('/WagesScreen')
  }

  const isDisabled =
    value.length == 0
  
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={80} >
        <Text style={styles.text}>Receita</Text>
        <View style={styles.valueContainer}>
          <TextInput keyboardType="numeric" style={[styles.input, { fontSize: 28}]} placeholderTextColor={Colors.paper} placeholder="R$ 3000,00" value={value} onChangeText={setValue}/>
        </View>
        <TouchableOpacity style={[styles.button, isDisabled && styles.buttonDisabled]} onPress={handleSubmit}>
          { loading ?
              <ActivityIndicator color={Colors.dark} />
            :
              <><Text style={[{ fontSize: 16, fontWeight: '500' },  isDisabled && {color: Colors.paper}]}>Atualizar</Text><Feather name="arrow-right" size={14} color={isDisabled ? Colors.paper : Colors.paper} disabled={isDisabled} /></>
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
    textAlign: 'center',
    marginBottom: 14,
    marginTop: 80
  }
});