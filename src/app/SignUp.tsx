import { Colors } from "@/constants/Colors";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link } from "expo-router";
import { Controller, FieldErrors, useForm } from "react-hook-form";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "../components/Toast";
import useAuth from "../hooks/useAuth";
import { SignUpSchema, SignUpSchemaProps } from "../schema/YupSignupSchema";
import { signInStyles } from "./SignIn";

export default function SignIn(){
  const { control, handleSubmit, formState: { errors } } = useForm<SignUpSchemaProps>({ resolver: yupResolver(SignUpSchema) })
  const { signup } = useAuth()

  function onSubmit(data: SignUpSchemaProps) {
    console.log(data)  
    signup(data);
  }

  function onError(errors: FieldErrors<SignUpSchemaProps>) {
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
          <Text style={signInStyles.welcomeMessage}>Olá, seja bem vindo!</Text>

          <Controller
              control={control}
              name="fullname"
              render={({ field: { onChange, onBlur, value } }) => (
                  <>
                  <TextInput
                      placeholder="Seu nome"
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      style={signInStyles.input}
                      placeholderTextColor='#ACACAC'
                      autoCapitalize="sentences"
                  />
                  {errors.password && (
                      <Text style={signInStyles.error}>{errors.password.message}</Text>
                  )}
                  </>
              )}
          />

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
                  {errors.password && (
                      <Text style={signInStyles.error}>{errors.password.message}</Text>
                  )}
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
                  </>
              )}
          />

          <Controller
              control={control}
              name="confirmPassword"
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
                  </>
              )}
          />

          <TouchableOpacity style={signInStyles.button} onPress={handleSubmit(onSubmit, onError)}><Text style={{ fontWeight: "bold", color: Colors.light_dark}}>Cadastrar</Text></TouchableOpacity>
          <Link href="/SignIn" style={signInStyles.redirect}>Já possui uma conta? <Text style={{ color: Colors.grass }}>Logar</Text></Link>
      </SafeAreaView>
    </View>
  )
}
