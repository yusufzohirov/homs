import { create } from "zustand"
import axios from "axios"

const api = "https://to-dos-api.softclub.tj/api/todos"
const usersApi = "https://to-dos-api.softclub.tj/api/users"

interface Store {
  todos: any[]
  users: any[]
  getTodos: () => Promise<void>
  getUsers: () => Promise<void>
  addTodo: (todo: any) => Promise<void>
  editTodo: (todo: any) => Promise<void>
  deleteTodo: (id: number) => Promise<void>
}

export const useTodoStore = create<Store>((set, get) => ({
  todos: [],
  users: [],

  getTodos: async () => {
    try {
      const { data } = await axios.get(api)
      set({ todos: data.data })
    } catch (error) {
      console.error(error)
    }
  },

  getUsers: async () => {
    try {
      const { data } = await axios.get(usersApi)
      set({ users: Array.isArray(data) ? data : data.data ?? [] })
    } catch (error) {
      console.error(error)
    }
  },

  addTodo: async (todo) => {
    try {
      const formData = new FormData()
      formData.append("name", todo.name)
      formData.append("description", todo.description)
      formData.append("userId", String(todo.userId))
      formData.append("images", todo.image)
      await axios.post(api, formData)
      get().getTodos()
    } catch (error) {
      console.error(error)
    }
  },

  editTodo: async (todo) => {
    try {
      await axios.put(api + "/" + todo.id, {
        name: todo.name,
        description: todo.description,
        userId: Number(todo.userId),
      })
      get().getTodos()
    } catch (error) {
      console.error(error)
    }
  },

  deleteTodo: async (id) => {
    try {
      await axios.delete(api + "/" + id)
      get().getTodos()
    } catch (error) {
      console.error(error)
    }
  },
}))