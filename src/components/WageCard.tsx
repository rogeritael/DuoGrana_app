import { Colors } from "@/constants/Colors";
import Feather from "@expo/vector-icons/Feather";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { formatCentsToBRL } from "../helpers/currency";
import expensesStore from "../store/expensesStore";
import userStore from "../store/userStore";

interface WageCardProps {
    theme: 'light' | 'dark'
    onPress: () => void
}

export default function WageCard({theme = 'dark', onPress}: WageCardProps){
    const { user, housemate } = userStore()
    const { expenses } = expensesStore()
    const [total, setTotal] = useState('')

  useEffect(() => {
    if(!user) return

    const total = expenses ?    
      expenses.reduce((acc, expense) => {
        return acc + expense.value;
      }, 0)
      :
      0

    setTotal(formatCentsToBRL(total))
  })

  return (
    <TouchableOpacity style={[styles.container, theme == 'dark' && styles.darkBg]} onPress={onPress}>
      <View style={styles.top}>
        <Text style={[styles.label, theme === 'dark' && {color: Colors.pastel}]}>
            {theme === 'dark' ? 'Sua Renda' : 'Renda do Parceiro'}
        </Text>
        <Text style={[styles.title, theme === 'dark' && {color: Colors.pastel}]}>{theme === 'dark' ? formatCentsToBRL(user?.wage || 0) : formatCentsToBRL(housemate?.wage || 0)}</Text>
        <Link href={"/(tabs)/home"} style={[styles.action, theme === 'dark' && {color: Colors.pastel}]}>Editar renda <Feather name="arrow-right" size={18} color={theme === 'dark' ? Colors.pastel : Colors.light_dark} /></Link>
      </View>
      <View style={styles.bottom}>
        <Text style={theme === 'dark' ? {color: Colors.pastel} : {color: Colors.light_dark} }>{total} Em despesas</Text>
      </View>
    </TouchableOpacity>
  )
}


const styles = StyleSheet.create({
  container: {
    height: 200,
    width: 328,
    borderRadius: 14,
    backgroundColor: Colors.pastel
  },
  darkBg: {
    backgroundColor: Colors.light_dark
  },
  top: {
    marginTop: 16,
    marginHorizontal: 18,
    height: 128,
    borderBottomWidth: 2,
    borderBottomColor: 'gray',
    borderStyle: 'dashed'
  },
  bottom: {
    height: 56,
    justifyContent: 'center',
    padding: 18
  },
  label: {
    // fontSize: 12
  },
  title: {
    fontSize: 28,
    fontWeight: '500'
  },
  action: {
    fontSize: 16,
    marginTop: 'auto',
    marginBottom: 12,
  },
});