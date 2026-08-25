import { Modal, StyleSheet, View } from "react-native";

export default function LoadingOperation(){
//   loading && (
//     <View style={styles.container}>
//       <ActivityIndicator color={Colors.grass} size={24} />
//     </View>
//   )

  <Modal
    style={styles.container}
    visible={true}
    transparent
    animationType="fade"
    statusBarTranslucent
  >
    <View style={styles.overlay}>

    </View>
  </Modal>
}


const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
});