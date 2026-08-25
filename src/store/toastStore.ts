import { create } from 'zustand';

interface toastStoreProps {
    message: string | undefined
    setMessage: (message: string | undefined) => void
}

export const toastStore = create<toastStoreProps>((set) => ({
    message: undefined,
    setMessage: (message) => set({ message }),
}));

export default toastStore;