import { create } from 'zustand'

const data = [
  { id: 1, name: 'ALi', age: 25, },
  { id: 2, name: 'Gani', age: 22, },
  { id: 3, name: 'Vali', age: 30, }
]

export const useCount = create((set) => ({
  count: data,

  addData: (user) => set((state) => ({ count: [...state.count, user] })),

  deletedData: (id) => set((state) => ({ count: state.count.filter((e) => e.id !== id) })),

  editData: (user) => set((state) => ({ count: state.count.map((e) => e.id === user.id ? user : e) }))
}))


