import { Colors } from "@/constants/Colors";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Href, router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import userStore from "../store/userStore";

export default function Actions(){
  const { housemate } = userStore()
  const isThereAHousemate = housemate === undefined

  function redirect(route: Href){
    router.push(route)
  }
  

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.item} onPress={() => redirect('/(notabs)/addExpenseScreen')}>
        <View style={styles.itemImageContainer}>
          <MaterialCommunityIcons name="plus" size={24} color={Colors.paper} />
        </View>
        <Text style={styles.itemText}>Adicionar Despesa</Text>
      </TouchableOpacity>
      {
        isThereAHousemate &&
          <TouchableOpacity style={styles.item} onPress={() => redirect('/(notabs)/AddHomemateScreen')}>
            <View style={styles.itemImageContainer}>
              <FontAwesome5 name="user-friends" size={18} color={Colors.paper} />
            </View>
            <Text style={styles.itemText}>Adicionar Parceiro</Text>
          </TouchableOpacity>
      }
      <TouchableOpacity style={styles.item} onPress={() => redirect('/(notabs)/WagesScreen')}>
        <View style={styles.itemImageContainer}>
          <MaterialIcons name="attach-money" size={26} color={Colors.paper}  />
        </View>
        <Text style={styles.itemText}>Configurar Renda</Text>
      </TouchableOpacity>
      {
        !isThereAHousemate &&
          <TouchableOpacity style={styles.item} onPress={() => redirect('/(notabs)/HousemateScreen')}>
            <View style={styles.itemImageContainer}>
              <MaterialIcons name="emoji-people" size={24} color={Colors.paper} />
            </View>
            <Text style={styles.itemText}>Gerenciar parceiro</Text>
          </TouchableOpacity>
      }

    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    flexDirection: 'row',
    gap: 26,
    // justifyContent: 'space-between'
  },
  item: {
    maxWidth: 60,
    gap: 8,
    alignItems: 'center'
  },
  itemImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: Colors.light_dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    color: Colors.pastel,
    textAlign: 'center',
    fontSize: 12
  }
});