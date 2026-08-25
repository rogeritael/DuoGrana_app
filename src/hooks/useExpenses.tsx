import { Alert } from "react-native"
import { supabase } from "../lib/supabase"
import expensesStore, { ExpenseProps } from "../store/expensesStore"
import toastStore from "../store/toastStore"
import { useUser } from "./useUser"

export function useExpenses(){
    const { getUser } = useUser()
    const { expenses, setExpenses } = expensesStore()
    const { setMessage } = toastStore()

    async function getUserExpenses(){
        const supabaseUser = await getUser()
        if(!supabaseUser){
            return Alert.alert('Usuário não autenticado')
        }
        
        const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', supabaseUser.id)
        
        if (error) {
            console.error('erro: '+error)
            throw error
        }
        
        setExpenses(data)
    }

    async function createExpense({name, value}: {name: string, value: number}){
        const supabaseUser = await getUser()

        if(!supabaseUser){
            return Alert.alert('Usuário não autenticado')
        }

        const expense = {
            name,
            value,
            user_id: supabaseUser.id
        }

        const { data, error } = await supabase
            .from('expenses')
            .insert(expense)

        if (error) {
            console.log(error)
            setMessage('Erro ao criar despesa! ❌ Por favor, tente mais tarde')
            return
        }

        setMessage('Despesa Criada com Sucesso! ✅')
    }

    async function updateExpense(updatedExpense: ExpenseProps){
        const supabaseUser = await getUser()

        if(!supabaseUser){
            setMessage('Erro ao atualizar despesa! ❌ Por favor, tente mais tarde')
            return
        }

        const { error } = await supabase
            .from('expenses')
            .update(updatedExpense)
            .eq('id', updatedExpense.id)
            .eq('user_id', supabaseUser.id)

        if(error){
            setMessage('Erro ao atualizar despesa! ❌ Por favor, tente mais tarde')
            return
        }
        
        if(!expenses) return
        const updatedExpenses = expenses.map((expense) =>
            expense.id === updatedExpense.id ? updatedExpense : expense
        )
        setExpenses(updatedExpenses)
        setMessage('Despesa Atualizada com Sucesso! ✅')
    }

    async function deleteExpense(id: string){
        const supabaseUser = await getUser()

        if(!supabaseUser){
            setMessage('Usuário não autenticado! ❌')
            return
        }

        const { error } = await supabase
            .from('expenses')
            .delete()
            .eq('id', id)
            .eq('user_id', supabaseUser.id)

        if(error){
            setMessage('Erro ao Deletar Despesa! ❌')
            return
        }

        const upadtedExpenses = expenses?.filter((item) => item.id !== id)
        upadtedExpenses &&
        setExpenses(upadtedExpenses)
        setMessage('Despesa Deletada com Sucesso! ✅')
    }

    return { getUserExpenses, createExpense, updateExpense, deleteExpense }
}