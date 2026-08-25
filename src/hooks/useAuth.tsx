import { router } from "expo-router"
import { supabase } from "../lib/supabase"
import toastStore from "../store/toastStore"

interface LoginProps {
    email: string,
    password: string
}

interface SignupProps {
    fullname: string,
    email: string,
    password: string
}


export default function useAuth(){
    const { setMessage } = toastStore()

    async function login({ email, password }: LoginProps){
        const { error, data } = await supabase.auth.signInWithPassword({
            email: email,
            password: password 
        })

        if(error){
            setMessage('Erro ao fazer login ❌')
            return
        }

        router.push('/(tabs)/home')
    }

    async function signup({ fullname, email, password}: SignupProps){
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    name: fullname,
                    fullname: fullname
                }
            }
        })

        if(error){
            console.log(error)
            setMessage('Erro ao criar conta! ❌ Por favor, tente mais tarde')
            return
        }
        
        setMessage('Conta Criada! ✅')
        router.push('/SignIn')
    }

    async function logoutUser() {
        const { error } = await supabase.auth.signOut()

        if (error) {
            console.error('Erro ao deslogar:', error.message)
            return
        }

        router.push('/SignIn')
    }

    async function verifyUser(){
        const {
            data: { session },
        } = await supabase.auth.getSession()

        return session?.user ? true : false
    }

    async function deleteUserAccount() {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) return

        // 1️⃣ Deleta expenses
        await supabase
            .from('expenses')
            .delete()
            .eq('user_id', user.id)

        // 2️⃣ Deleta housemates
        await supabase
            .from('housemates')
            .delete()
            .eq('user_id', user.id)

        // 3️⃣ Deleta o usuário autenticado
        const { error } = await supabase.auth.admin.deleteUser(user.id)

        if (error) {
            setMessage('Erro ao excluir conta ❌')
            return
        }

        setMessage('Conta excluída com sucesso ✅')
        router.push('/SignIn')
    }


    return { login, signup, logoutUser, verifyUser, deleteUserAccount }
}
