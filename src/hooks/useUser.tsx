import { useState } from "react"
import { supabase } from "../lib/supabase"
import toastStore from "../store/toastStore"
import userStore, { HousemateProps } from "../store/userStore"

interface UpdateHousemateParams {
  id: string
  name: string
  wage: number
}

export function useUser(){
    const { user, setUser, housemate, setHousemate } = userStore()
    const [loadingDBOperation, setLoadingDBOpreation] = useState<boolean>(false)
    const { setMessage } = toastStore()

    async function getUser(){
        const {
            data: { user },
        } = await supabase.auth.getUser()

        return user
    }

    async function updateWage(wage: number){
        const supabaseUser = await getUser()
    
        if(!supabaseUser){
            setMessage('Erro! ❌ Usuário não encontrado.')
            return
        }

         const { error } = await supabase
            .from('users')
            .update({ wage })
            .eq('id', supabaseUser.id)

        if (error) {
            setMessage('Erro ao atualizar renda! ❌ Por favor, tente mais tarde')
            return
        }

        if(!user) return
        const updatedUser = {...user, wage}
        setUser(updatedUser)
        setMessage('Renda Atualizada com Sucesso! ✅')
    }

    async function updateImage(image: string){
        const supabaseUser = await getUser()
    
        if(!supabaseUser){
            setMessage('Erro! ❌ Usuário não encontrado.')
            return
        }

         const { error } = await supabase
            .from('users')
            .update({ image })
            .eq('id', supabaseUser.id)

        if (error) {
            setMessage('Erro ao atualizar imagem! ❌ Por favor, tente mais tarde')
            return
        }

        if(!user) return
        const updatedUser = {...user, image}
        setUser(updatedUser)
        setMessage('Imagem Atualizada com Sucesso! ✅')
    }

    async function createHousemate({name, wage}: {name: string, wage: number}){
        const user = await getUser()
    
        if(!user){
            setMessage('Algo deu errado! ❌ Por favor, tente mais tarde')
            return
        }

        const housemate = {
            name,
            wage,
            user_id: user.id
        }

        const { error } = await supabase
            .from('housemates')
            .insert(housemate)

        if (error) {
            setMessage('Erro ao criar parceiro! ❌ Por favor, tente mais tarde')
            return
        }

        const newHousemates = await getHousemates();
        setHousemate(newHousemates[0] ?? null);
        setMessage('Parceiro Criado com Sucesso! ✅')
    }

    async function getUserProfile() {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('Usuário não autenticado')
        }

        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', user.id)
            .single()

        if (error) {
            console.error(error)
            throw error
        }

        setUser(data)
    }

    async function getHousemates() {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            throw new Error('Usuário não autenticado')
        }

        const { data, error } = await supabase
            .from('housemates')
            .select('*')
            .eq('user_id', user.id)

        if (error) {
            console.error('Erro ao buscar housemates:', error)
            throw error
        }

        setHousemate(data[0])
        return data
    }

    async function deleteHousemate({housemateId}: {housemateId: string}) {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            setMessage('Erro ao deletar Parceiro! ❌')
            return
        }

        const { error } = await supabase
            .from('housemates')
            .delete()
            .eq('id', housemateId)
            .eq('user_id', user.id)

        if (error) {
            setMessage('Erro ao deletar Parceiro! ❌')
            return
        }

        setHousemate(null)
        setMessage('Parceiro Removido com Sucesso! ✅')
    }

    async function updateHousemate({ id, name, wage }: UpdateHousemateParams) {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            setMessage('Erro ao atualizar Parceiro! ❌')
            return
        }

        const { error } = await supabase
            .from('housemates')
            .update({
                name,
                wage,
            })
            .eq('id', id)
            .eq('user_id', user.id)

        if (error) {
            setMessage('Erro ao atualizar Parceiro! ❌')
            throw error
        }

        if (!housemate) return
        const upddatedHousemate: HousemateProps = ({...housemate, name, wage})
        setHousemate(upddatedHousemate)
        setMessage('Parceiro Atualizado com Sucesso! ✅')
    }

    return { getUser, updateWage, createHousemate, getUserProfile, getHousemates, deleteHousemate, updateHousemate, updateImage }
}