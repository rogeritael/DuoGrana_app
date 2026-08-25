import { Colors } from "@/constants/Colors";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { formatCentsToBRL } from "../helpers/currency";
import { divide } from "../helpers/divide";
import expensesStore from "../store/expensesStore";
import userStore from "../store/userStore";

export default function CreditCard(){
  const { expenses } = expensesStore()
  const [total, setTotal] = useState<string>('')
  const [toBePaid, setToBePaid] = useState<string>('')
  const { user, housemate } = userStore()

  useEffect(() => {
    if(!user) return
    const total = expenses ?    
      expenses.reduce((acc, expense) => {
        return acc + expense.value;
      }, 0)
      :
      0

      setTotal(formatCentsToBRL(total))
      
      if (total === 0) {
        setToBePaid('R$ 0')
      } else {
        const value = divide({
          wage: user.wage,
          total: user.wage + (housemate ? housemate?.wage : 0),
          expenseValue: total
        })
        setToBePaid(value)
      }
  }, [])

  return (
    <View style={styles.container}>
        <View style={{ flexDirection: 'row', justifyContent: "space-between" }}>
          <Text style={{ color: Colors.pastel, fontWeight: 'bold', fontSize: 16 }}>BANK</Text>
          <View style={{ flexDirection: 'row', justifyContent: "space-between" }}><Text style={{ color: Colors.pastel, fontWeight: 'bold' }}>DUO</Text><Text style={{ color: Colors.pastel }}>GRANA</Text></View>
        </View>
        <View style={styles.figuresContainer}>
          <Image style={styles.figure} source={require('../../assets/images/icons/chip.png')} />
          <Image style={styles.figure} source={require('../../assets/images/icons/contactless.png')} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: "space-between" }}>
          <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', gap: 6}}>
            <Text style={{ color: Colors.pastel, textTransform: 'uppercase', fontSize: 8, maxWidth: 25, textAlign: 'right'}}>sua parte</Text>
            <Text style={{ color: Colors.pastel, fontWeight: 600 }}>{toBePaid}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: "space-between", alignItems: 'center', gap: 6}}>
            <Text style={{ color: Colors.pastel, textTransform: 'uppercase', fontSize: 8, maxWidth: 41, textAlign: 'right'}}>total em despesas</Text>
            <Text style={{ color: Colors.pastel, fontWeight: 600 }}>{total}</Text>
          </View>
        </View>
        <Text style={{ color: Colors.pastel, textTransform: 'uppercase', letterSpacing: 8 }}>{user?.name}</Text>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light_dark,
    height: 200,
    borderRadius: 16,
    marginTop: 20,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  figuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  figure: {
    height: 26,
    width: 26,
    objectFit: 'contain'
  },
});