import { Colors } from '@/constants/Colors'
import Actions from '@/src/components/Actions'
import CreditCard from '@/src/components/CreditCard'
import CustomText from '@/src/components/CustomText'
import ExpenseItem from '@/src/components/ExpenseItem'
import Toast from '@/src/components/Toast'
import UserHeader from '@/src/components/UserHeader'
import { useExpenses } from '@/src/hooks/useExpenses'
import { useUser } from '@/src/hooks/useUser'
import expensesStore from '@/src/store/expensesStore'
import userStore from '@/src/store/userStore'
import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function TabTwoScreen() {
  const { getUserProfile, getHousemates,} = useUser()
  const { housemate } = userStore()
  const { getUserExpenses } = useExpenses()
  const { expenses } = expensesStore()
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        await getUserProfile()
        await getHousemates()
        await getUserExpenses()


      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if(loading){
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.dark }}>
        <ActivityIndicator color={Colors.pastel} size={24} />
      </View>
    )
  }
  
  return (
    <View style={{ flex: 1, backgroundColor: Colors.dark }}>
      <Toast />
    <FlatList
      data={expenses}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      ListHeaderComponent={
        <View style={styles.user_area}>
          <SafeAreaView>
            <UserHeader />
            <CreditCard />
            <Actions />
            <CustomText style={{ color: Colors.paper, fontSize: 16, marginTop: 14
            }}>Despesas</CustomText>
          </SafeAreaView>
        </View>
      }
      ListEmptyComponent={
        <View style={{ marginTop: 60, alignItems: 'center' }}>
          <Text style={{ color: Colors.paper, fontSize: 16 }}>
            Nenhuma despesa cadastrada
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <ExpenseItem title={item.name} value={item.value} id={item.id}/>
      )}
    />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    gap: 14,
    paddingBottom: 20
  },
  user_area: {
    backgroundColor: Colors.pastel,
    height: 194,
    padding: 31,
    marginBottom: 360
  },
  button: {
    backgroundColor: "#fff"
  }
})
