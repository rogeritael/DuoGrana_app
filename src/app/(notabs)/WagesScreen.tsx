import { Colors } from "@/constants/Colors";
import Toast from "@/src/components/Toast";
import WageCard from "@/src/components/WageCard";
import userStore from "@/src/store/userStore";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Wages(){
  const { housemate, user } = userStore()

  return (
    <View style={styles.container}>
        <Toast />
        <WageCard theme="dark" onPress={() => router.push(`/(notabs)/UpdateWageScreen/${user?.id}`)}/>
        {
          housemate &&
          <WageCard theme="light" onPress={() => router.push(`/(notabs)/UpdateWageScreen/${housemate.id}`)}/>
        }
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.dark,
    flex: 1,
    alignItems: 'center',
    gap: 40,
    paddingTop: 60
  },
  inner: {

  }
});