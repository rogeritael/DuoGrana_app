import { Colors } from "@/constants/Colors";
import ConfirmModal from "@/src/components/ConfirmModal";
import useAuth from "@/src/hooks/useAuth";
import { useUser } from "@/src/hooks/useUser";
import userStore from "@/src/store/userStore";
import * as ImagePicker from 'expo-image-picker';
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Profile(){
  const { user } = userStore()
  const { updateImage } = useUser()
  const { logoutUser, deleteUserAccount } = useAuth()
  const [modalVisible, setModalVisible] = useState(false)
  const [modalInfos, setmodalInfos] = useState({
    subtitle: '',
    buttonText: '',
    description: '',
    action: () => {}
  })

  useEffect(() => {
    if(!user){
        router.push('/(tabs)/home')
    }  
  })

  function openModal(action: 'logout' | 'delete'){
    setModalVisible(true)

    if(action === 'logout'){
        setmodalInfos({
            subtitle: 'Fazer logout',
            buttonText: 'Sair',
            description: 'Ao fazer logout você precisará entrar com seu email e senha novamente',
            action: logoutUser
        })
    } else if(action === 'delete'){
        setmodalInfos({
            subtitle: 'Excluir conta',
            buttonText: 'Excluir',
            description: 'Ao excluir sua conta você perderá todos os seus dados. Tem certeza que deseja prosseguir?',
            action: deleteUserAccount
        })
    }

    console.log(action)
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!permission.granted) {
        alert('Permissão para acessar a galeria é necessária')
        return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    quality: 1,
    base64: true,
    });

    if (!result.canceled) {
        const base64 = result.assets?.[0]?.base64        
        base64 && updateImage(base64)
    } 
  }

  return (
    <>
    <ConfirmModal buttonText={modalInfos.buttonText} descriptionText={modalInfos.description} setVisible={setModalVisible} visible={modalVisible} subtitleText={modalInfos.subtitle} onSubmit={modalInfos.action} />

    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.header}>Configurações</Text>
      </View>
      <View style={styles.user_infos}>
        <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
            <Image style={styles.image}
                source={
                    user?.image
                    ? { uri: `data:image/jpeg;base64,${user.image}` }
                    : require('@/assets/images/figures/avatar.jpeg')
                }
            />
        </TouchableOpacity>
        <View style={{ gap: 2 }}>
          <Text style={{ color: Colors.pastel, fontSize: 18, fontWeight: 'bold' }}>{user?.name}</Text>
          <Text style={{ color: Colors.paper, }}>{user?.email}</Text>
        </View>
      </View>
      <View style={{ marginTop: 24,  backgroundColor:  Colors.light_dark, borderRadius: 20, gap: 8  }}>
        <TouchableOpacity style={{ flexDirection: 'row', gap: 12, paddingVertical: 24, paddingHorizontal: 20, alignItems: 'center', borderBottomWidth: 1, borderColor: '#212121'}}
          onPress={() => {router.push('/faq')}}
        >
          <Image style={styles.settings_item_image} source={require('@/assets/images/icons/information.png')} />
          <Text style={{ color: Colors.pastel }}>FAQ</Text>
          <Image style={[styles.settings_item_image, { marginLeft: 'auto', width: 12, height: 12}]} source={require('@/assets/images/icons/chevron-right.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={{ flexDirection: 'row', gap: 12, paddingVertical: 24, paddingHorizontal: 20, alignItems: 'center', borderBottomWidth: 1, borderColor: '#212121'}}
          onPress={() => router.push('/servicesTerms')}
        >
          <Image style={[styles.settings_item_image, {width:22 , height:22}]} source={require('@/assets/images/icons/info.png')} />
          <Text style={{ color: Colors.pastel }}>Termos de serviço</Text>
          <Image style={[styles.settings_item_image, { marginLeft: 'auto', width: 12, height: 12}]} source={require('@/assets/images/icons/chevron-right.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={{ flexDirection: 'row', gap: 12, paddingVertical: 24, paddingHorizontal: 20, alignItems: 'center'}}
          onPress={() => router.push('/userPolitics')}
        >
          <Image style={styles.settings_item_image} source={require('@/assets/images/icons/user.png')} />
          <Text style={{ color: Colors.pastel }}>Política de usuário</Text>
          <Image style={[styles.settings_item_image, { marginLeft: 'auto', width: 12, height: 12}]} source={require('@/assets/images/icons/chevron-right.png')} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={{ backgroundColor: Colors.pastel, alignItems: 'center', flexDirection: 'row', height: 54, borderRadius: 8, marginTop: 'auto', justifyContent: 'center', marginBottom: -20}}
        onPress={() => openModal('logout')}
      >  
        <Image style={[styles.settings_item_image, { width: 14, height: 14, marginRight: 6}]} source={require('@/assets/images/icons/logout.png')} />
        <Text>Sair</Text>
      </TouchableOpacity>
    </SafeAreaView>
    </>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark,
    width: '100%',
    paddingHorizontal: 20,
  },
  header: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 'auto',
    marginTop: 24
  },
  user_infos: {
    backgroundColor: Colors.light_dark,
    flexDirection: 'row',
    padding: 14,
    borderRadius: 24,
    alignItems: 'center',
    gap: 14,
    marginTop: 24
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 120,
    backgroundColor: Colors.pastel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 120,
    backgroundColor: Colors.light_dark,
  },
  settings_item_image: {
    width: 20,
    height: 20,
  },
});