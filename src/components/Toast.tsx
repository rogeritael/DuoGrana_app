import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import toastStore from "../store/toastStore";

export default function Toast(){
    const { message, setMessage } = toastStore()

    const translateY = useRef(new Animated.Value(-20)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (!message) {
        // SAÍDA
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                    toValue: -20,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]).start();

            return;
        }

        // ENTRADA
        Animated.parallel([
        Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }),
        Animated.timing(translateY, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }),
        ]).start();

        // SAÍDA
        const timer = setTimeout(() => {
            Animated.parallel([
                Animated.timing(opacity, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
                }),
                Animated.timing(translateY, {
                toValue: -20,
                duration: 200,
                useNativeDriver: true,
                }),
            ]).start(() => {
                setMessage(undefined);
            });
            }, 2000);

        return () => clearTimeout(timer);

    }, [message])

    return (
        <SafeAreaView pointerEvents="box-none" style={styles.wrapper}>
            <Animated.View
                style={[
                styles.container,
                    {
                        opacity,
                        transform: [{ translateY }],
                    },
                ]}
            >
                <Text style={styles.text}>{message}</Text>
            </Animated.View>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    wrapper: {
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        zIndex: 999,
        elevation: 999,
        alignItems: "center",
    },
    container: {
        marginTop: 12,
        padding: 16,
        backgroundColor: "#333",
        borderRadius: 8,
    },
    text: {
        color: "#fff",
        textAlign: "center",
    },
});