import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ExpenseItemProps {
    id: string
    title: string
    value: number
}

export default function ExpenseItem({ id, title, value }: ExpenseItemProps){
  return (
    <TouchableOpacity style={styles.container} onPress={() => router.push(`/(notabs)/ExpenseScreen/${id}`)}>
      <View style={{ gap: 6, flexDirection: 'row', alignItems: 'center' }}>
        {/* <MaterialCommunityIcons name="propane-tank-outline" size={18} color={Colors.pastel} style={{ opacity: 0.3 }} /> */}
        <Text style={styles.title}>{title}</Text>
      </View>
      {/* <Text style={styles.text}><Text style={{ fontSize: 12 }}></Text>{formatCentsToBRL(value)}</Text> */}
      <Image style={{ width: 12, height: 12 }} source={require('@/assets/images/icons/chevron-right.png')} />
    </TouchableOpacity>
  )
}


const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 21,
    marginHorizontal: 30,
    borderRadius: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.light_dark,
    alignItems: 'center',
    borderColor: Colors.grass,
  },
  title: {
    color: Colors.pastel,
    fontSize: 16
  },
  text: {
    color: Colors.paper,
    fontSize:16,
    fontWeight: '300',
  }
});