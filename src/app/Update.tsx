import { Colors } from "@/constants/Colors";
import Constants from 'expo-constants';
import { Image, Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
// npx expo install react-native-version-check

export default function Update(){
    function handleUpdate() {
        const androidPackageName = Constants.expoConfig?.android?.package;
        const iosAppId = Constants.expoConfig?.ios?.bundleIdentifier; // ou App Store ID

        if (Platform.OS === "android" && androidPackageName) {
            Linking.openURL(
            `https://play.google.com/store/apps/details?id=${androidPackageName}`
            );
        }

        if (Platform.OS === "ios" && iosAppId) {
            Linking.openURL(
            `https://apps.apple.com/app/id${iosAppId}`
            );
        }
    }
  return (
    <View style={styles.container}>
        <Image style={styles.figure} source={require('@/assets/images/icons/logo.png')} />
        <Text style={styles.title}>Atualização disponível 🚀</Text>
        <Text style={styles.description}>Uma nova versão do aplicativo está disponível.</Text>
        <Text style={styles.description}>Atualize agora para garantir a melhor experiência, com mais estabilidade, segurança e novas melhorias.</Text>
        <TouchableOpacity style={styles.button} onPress={handleUpdate}><Text style={styles.buttonText}>Atualizar</Text></TouchableOpacity>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    gap: 4,
  },
  figure: {
    width: 64,
    height: 64,
    marginBottom: 14
  },
  title: {
    color: Colors.pastel,
    fontSize: 18,
    fontWeight: 'bold'
  },
  description: {
    color: Colors.pastel,
    textAlign: 'center'
  },
  button: {
    backgroundColor: Colors.grass,
    borderRadius: 8,
    padding: 16,
    width: '100%',
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    fontWeight: '500',
    fontSize: 16
  }
});