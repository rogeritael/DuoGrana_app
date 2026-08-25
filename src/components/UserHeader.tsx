import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import useAuth from "../hooks/useAuth";
import userStore from "../store/userStore";
import CustomText from "./CustomText";

export default function UserHeader(){
  const { user } = userStore()
  const { logoutUser } = useAuth()
  
  return (
    <Pressable onPress={() => router.push('/(tabs)/profile')}>
      <Text style={styles.welcome_message}>Bem vindo(a),</Text>
      <View style={styles.container}>
          <View style={styles.profileContainer}>
              <Image style={styles.profileImage} 
                source={
                  user?.image
                    ? { uri: `data:image/jpeg;base64,${user.image}` }
                    : require('@/assets/images/figures/avatar.jpeg')
                }
              />
          </View>
          <View style={styles.userName}>
              <CustomText weight="semibold" style={styles.userNameText}>{user?.name}</CustomText>
          </View>
      </View>
    </Pressable>
  )
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  welcome_message: {
    fontSize: 16,
    fontWeight: 400,
    marginBottom: 6,
    marginTop: -8,
  },
  profileContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.light_dark,
    overflow: 'hidden',
 },
  profileImage: {
    width: 56,
    height: 56,
    objectFit: 'cover'
  },
  userName: {
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.grass,
    paddingHorizontal: 18,
    borderRadius: 16
  },
  userNameText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.light_dark
  },
});