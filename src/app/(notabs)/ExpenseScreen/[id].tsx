import { Colors } from "@/constants/Colors";
import Toast from "@/src/components/Toast";
import { formatCentsToBRL, parseCurrencyToCents } from "@/src/helpers/currency";
import { divide } from "@/src/helpers/divide";
import { useExpenses } from "@/src/hooks/useExpenses";
import expensesStore, { ExpenseProps } from "@/src/store/expensesStore";
import userStore from "@/src/store/userStore";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExpenseScreen(){
  const { id } = useLocalSearchParams<{ id: string }>();
  const { expenses } = expensesStore()
  const [expense, setExpense] = useState<ExpenseProps>()
  const { deleteExpense, updateExpense } = useExpenses()
  const [value, setValue] = useState<string>('')
  const [name, setName] = useState<string>('')
  const { user, housemate } = userStore()


  useEffect(() => {
    if (!expenses || !user) return

    const foundExpense = expenses.find(item => item.id.toString() === id)
    if (!foundExpense) {
      router.push('/home')
      return
    }

    setName(foundExpense.name)
    setValue(formatCentsToBRL(foundExpense.value))
    setExpense(foundExpense)
  },[])

  if(!expense){
    return (
      <View><Text>carregando</Text></View>
    )
  }

  const expenseValueInCents = value.length > 0 ? parseCurrencyToCents(value) : expense.value

  async function handleUpdate(){
    if(!expense) return
    const formatedValue = parseCurrencyToCents(value)
    const updatedExpense  = {...expense, value: formatedValue, name: name}

    await updateExpense(updatedExpense)
  }

  async function handleDelete(){
    await deleteExpense(id)
    router.push('/(tabs)/home')
  }

  
  return (
    <View style={styles.container}>
      <Toast />
        <SafeAreaView style={styles.innerContainer}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 40}}>
              <TouchableOpacity 
                onPress={() => router.back()} 
                style={{  }}
              >
                <Image style={{ width: 18, height: 18}} source={require("@/assets/images/icons/return_arrow.png")} />
              </TouchableOpacity>
              <Text style={styles.title}>{expense.name}</Text>
            </View>
            <View>
              <Text style={styles.label}>Nome</Text>
              <TextInput style={styles.input} placeholder={expense.name} placeholderTextColor={Colors.paper} value={name} onChangeText={setName}/>
              <Text style={styles.label}>Valor</Text>
              <TextInput
                keyboardType="numeric" 
                style={styles.input} 
                placeholder={formatCentsToBRL(expense.value)} 
                placeholderTextColor={Colors.paper} 
                value={value} 
                onChangeText={(text) => {
                  const onlyNumbers = text.replace(/\D/g, '')
                  if (!onlyNumbers) {
                    setValue('')
                    return
                  }
                  const cents = Number(onlyNumbers)
                  setValue(formatCentsToBRL(cents))
                }}/>
              <Text style={styles.label}>Sua Parte</Text>
              <Text style={styles.nonInput}>
                {
                  divide({
                    total: (user!.wage+(housemate ? housemate.wage : 0)),
                    wage: user!.wage,
                    expenseValue: expenseValueInCents
                  })
                }
              </Text>
              {user && housemate &&
                <>
                <Text style={styles.label}>Parte do Parceiro</Text>
                <Text style={styles.nonInput}>
                  {
                    divide({
                      total: (user!.wage+(housemate ? housemate.wage : 0)),
                      wage: housemate!.wage,
                      expenseValue: expenseValueInCents
                    })
                  }
                </Text>
                </>
              }
              
            </View>
            <View style={{ flexDirection: 'row', gap: 20 }}>
                <TouchableOpacity style={styles.button} onPress={handleUpdate}><Text style={{ fontWeight: '500' }}>Atualizar</Text></TouchableOpacity>
                <TouchableOpacity style={styles.deleteButtonContainer} onPress={handleDelete}><MaterialIcons name="delete-outline" size={24} color="black" /></TouchableOpacity>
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
  nonInput: {
    color: Colors.paper,
    fontSize: 16,
    borderBottomColor: '#2d2d2d',
    borderBottomWidth: 0.25,
    marginTop: 8,
    paddingBottom: 10
  },
  title: {
    color: Colors.pastel,
    fontSize: 20,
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