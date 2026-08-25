import { Colors } from '@/constants/Colors';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { checkUpdate } from '../helpers/checkUpdate';
import useAuth from '../hooks/useAuth';

export default function Index() {
  const { verifyUser } = useAuth()
  
  useEffect(() => {
    checkUpdate()

    async function checkUser() {
      const user = await verifyUser()

      if (user) {
        router.push('/(tabs)/home')
      } else {
        router.push('/SignIn')
      }
    }

    checkUser()
  }, [])

  const [fontsLoaded] = useFonts({
    'Inter-Black': require('../../assets/fonts/Inter_28pt-Black.ttf'),
    'Inter-Bold': require('../../assets/fonts/Inter_28pt-Bold.ttf'),
    'Inter-ExtraLight': require('../../assets/fonts/Inter_28pt-ExtraLight.ttf'),
    'Inter-Light': require('../../assets/fonts/Inter_28pt-Light.ttf'),
    'Inter-Medium': require('../../assets/fonts/Inter_28pt-Medium.ttf'),
    'Inter-Regular': require('../../assets/fonts/Inter_28pt-Regular.ttf'),
    'Inter-SemiBold': require('../../assets/fonts/Inter_28pt-SemiBold.ttf'),
  })

  if (!fontsLoaded) {
    return null
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size={24} color={Colors.grass}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
