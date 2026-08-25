import { create } from 'zustand';


interface userStoreProps {
    user: UserProps | null
    housemate: HousemateProps | null
    setUser: (user: UserProps | null) => void
    setHousemate: (housemate: HousemateProps | null) => void
}

export interface UserProps {
    created_at: string
    email: string
    id: string
    image: string
    name: string
    premium: boolean
    wage: number
}


export interface HousemateProps {
    created_at: string
    email: string
    id: string
    name: string
    wage: number
}

export const userStore = create<userStoreProps>((set) => ({
    user: null,
    housemate: null,
    setUser: (user) => set({ user }),
    setHousemate: (housemate) => set({ housemate }), 
}));

export default userStore;