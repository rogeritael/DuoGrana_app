import { create } from 'zustand';

interface expensesStoreProps {
    expenses: ExpenseProps[] | null
    usershare: number
    housemateshare: number
    total: number
    setExpenses: (expenses: ExpenseProps[]) => void
    setUsershare: (value: number) => void
    setHousemateshare: (value: number) => void
    setTotal: (value: number) => void
}

export interface ExpenseProps {
    id: string
    created_at: string
    name: string
    value: number
    user_id: string
}

export const expensesStore = create<expensesStoreProps>((set) => ({
    expenses: null,
    usershare: 0,
    housemateshare: 0,
    total: 0,
    setExpenses: (expenses) => set({ expenses }),
    setUsershare: (usershare) => set({ usershare }),
    setHousemateshare: (housemateshare) => set({ housemateshare }),
    setTotal: (total) => set({ total }),
}));

export default expensesStore;