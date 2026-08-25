import { Colors } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ConfirmModalProps {
    visible: boolean,
    subtitleText: string,
    descriptionText: string,
    buttonText: string,
    onSubmit: () => void,
    setVisible: React.Dispatch<React.SetStateAction<boolean>>,
}

export default function ConfirmModal({ visible, setVisible, descriptionText, subtitleText, buttonText, onSubmit }: ConfirmModalProps){
    
    return (
        <Modal
            style={styles.container}
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Ionicons onPress={() => setVisible(false)} style={styles.closeIcon} name="close" size={24} color={Colors.dark}/>
                    <Text style={styles.subtitle}>{subtitleText}</Text>
                    <Text style={styles.description}>{descriptionText}</Text>
                    <TouchableOpacity style={styles.button} onPress={onSubmit}><Text style={styles.buttonText}>{buttonText}</Text></TouchableOpacity>
                </View>
            </View>
        </Modal>
    )
}

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
        container: {
        backgroundColor: Colors.pastel,
        paddingHorizontal: 14,
        paddingVertical: 22,
        borderRadius: 12,
        minWidth: '80%',
        maxWidth: '80%',
    },
    closeIcon: {
        marginLeft: 'auto',
        marginBottom: 8,
        marginTop: -10
    },
    logo: {
        width: 40,
        height: 40,
        objectFit: 'contain',
        margin: 'auto'
    },
    subtitle: {
        fontSize: 18,
        fontWeight: '500',
        textAlign: 'center'
    },
    description: {
        color: Colors.light_dark,
        marginTop: 8,
        textAlign: 'center'
    },
    button: {
        backgroundColor: Colors.light_dark,
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold'
    }
})