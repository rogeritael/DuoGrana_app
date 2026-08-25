import { Colors } from '@/constants/Colors';
import { yupResolver } from '@hookform/resolvers/yup';
import { Link } from "expo-router";
import { Controller, FieldErrors, useForm } from 'react-hook-form';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from '../components/Toast';
import useAuth from '../hooks/useAuth';
import { SignInSchema, SignInSchemaProps } from "../schema/YupSigninSchema";

export default function SignIn(){
    const { control, handleSubmit, formState: { errors } } = useForm<SignInSchemaProps>({ resolver: yupResolver(SignInSchema) })
    const { login } = useAuth()

    function onSubmit(data: SignInSchemaProps) {
        login(data)
    }

    function onError(errors: FieldErrors<SignInSchemaProps>) {
        const firstError = Object.values(errors)
        .map((error) => error?.message)
        .find(Boolean);

        console.log('Error: '+firstError)
    }

    return (
        <View style={signInStyles.container}>
            <Toast />
            <SafeAreaView style={signInStyles.innerContainer}>

                <Image style={signInStyles.logo} source={require('@/assets/images/icons/logo.png')}/>
                <Text style={signInStyles.welcomeMessage}>Bem vindo de Volta!</Text>

                <Controller
                    control={control}
                    name="email"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <>
                        <TextInput
                            placeholder="Seu email"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            style={signInStyles.input}
                            placeholderTextColor='#ACACAC'
                            autoCapitalize="none"
                        />
                        </>
                    )}
                />

                <Controller
                    control={control}
                    name="password"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <>
                        <TextInput
                            placeholder="Sua senha"
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            secureTextEntry
                            style={signInStyles.input}
                            placeholderTextColor='#ACACAC'
                        />
                        {errors.email && (
                            <Text style={signInStyles.error}>{errors.email.message}</Text>
                        )}
                        {errors.password && (
                            <Text style={signInStyles.error}>{errors.password.message}</Text>
                        )}
                        </>
                    )}
                />

                <TouchableOpacity style={signInStyles.button} onPress={handleSubmit(onSubmit, onError)}><Text style={{ fontWeight: "bold", color: Colors.light_dark}}>Entrar</Text></TouchableOpacity>
                <Link href="/SignUp" style={signInStyles.redirect}>Ainda não tem uma conta? <Text style={{ color: Colors.grass }}>Criar</Text></Link>
            </SafeAreaView>
        </View>
    )
}


export const signInStyles = StyleSheet.create({
  container: {

    flex: 1,
    backgroundColor: Colors.dark
  },
  innerContainer: {
    borderWidth: 1,
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30
  },
  button: {
    backgroundColor: Colors.grass,
    padding: 16,
    width: '100%',
    borderRadius: 8,
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',   
  },
  redirect: {
    color: Colors.paper,
  },
  input: {
    borderWidth: 1,
    borderColor: '#262626',
    borderRadius: 8,
    width: '100%',
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#ACACAC',
    height: 60,
    marginBottom: 24
  },
  error: {
    color: 'red',
    marginBottom: 14
  },
  logo: {
    width: 94,
    height: 77,
    borderWidth: 1,
    objectFit: 'contain',
    marginBottom: 14
  },
  welcomeMessage: {
    color: Colors.pastel,
    fontSize: 22,
    marginBottom: 60
  },
});