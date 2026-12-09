import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import axios from "axios"
import type { ApiResponse } from "../../types"

const api = "https://to-dos-api.softclub.tj/api/todos"

interface TodoImage {
  id: number
  url: string
}

interface Todo {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority?: string
  dueDate: string | null
  createdAt?: string
  updatedAt?: string
  userId?: number | null
  owner?: string | null
  images?: TodoImage[]
}

interface TodoForm {
  name: string
  description: string
  dueDate: string
  userId: string
  images: File[]
}

type TodoInput = Omit<TodoForm, "userId"> & {
  userId: number
}

type TodoUpdate = Omit<TodoInput, "images"> & {
  id: number
}

interface TodoState {
  data: Todo[]
  isLoading: boolean
  isDialogOpen: boolean
  editingId: number | null
  form: TodoForm
}

const emptyForm: TodoForm = {
  name: "",
  description: "",
  dueDate: "",
  userId: "",
  images: [],
}

const initialState: TodoState = {
  data: [],
  isLoading: false,
  isDialogOpen: false,
  editingId: null,
  form: { ...emptyForm },
}

export const getTodos = createAsyncThunk("todo2/getTodos", async () => {
  try {
    const { data } = await axios.get<ApiResponse<Todo[]>>(api)
    return data.data
  } catch (error) {
    console.log(error)
    throw error
  }
})

export const addTodo = createAsyncThunk(
  "todo2/addTodo",
  async (newTodo: TodoInput, { dispatch }) => {
    try {
      const formData = new FormData()
      formData.append("name", newTodo.name)
      formData.append("description", newTodo.description)
      formData.append("dueDate", newTodo.dueDate)
      formData.append("userId", String(newTodo.userId))

      newTodo.images.forEach((image) => {
        formData.append("images", image)
      })

      await axios.post(api, formData)
      await dispatch(getTodos()).unwrap()
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("POST response:", error.response?.data)
      } else {
        console.log(error)
      }
      throw error
    }
  },
)

export const editTodo = createAsyncThunk(
  "todo2/editTodo",
  async (editedTodo: TodoUpdate, { dispatch }) => {
    try {
      const { id, ...todo } = editedTodo
      await axios.put(`${api}/${id}`, todo)
      await dispatch(getTodos()).unwrap()
    } catch (error) {
      console.log(error)
      throw error
    }
  },
)

export const deleteTodo = createAsyncThunk(
  "todo2/deleteTodo",
  async (id: number, { dispatch }) => {
    try {
      await axios.delete(`${api}/${id}`)
      await dispatch(getTodos()).unwrap()
    } catch (error) {
      console.log(error)
      throw error
    }
  },
)

const todo2Slice = createSlice({
  name: "todo2",
  initialState,
  reducers: {
    openAddTodoDialog: (state) => {
      state.editingId = null
      state.form = { ...emptyForm }
      state.isDialogOpen = true
    },
    openEditTodoDialog: (state, action: PayloadAction<Todo>) => {
      state.editingId = action.payload.id
      state.form = {
        name: action.payload.name,
        description: action.payload.description,
        dueDate: action.payload.dueDate?.slice(0, 10) ?? "",
        userId: String(action.payload.userId ?? ""),
        images: [],
      }
      state.isDialogOpen = true
    },
    closeTodoDialog: (state) => {
      state.isDialogOpen = false
      state.editingId = null
      state.form = { ...emptyForm }
    },
    setTodoName: (state, action: PayloadAction<string>) => {
      state.form.name = action.payload
    },
    setTodoDescription: (state, action: PayloadAction<string>) => {
      state.form.description = action.payload
    },
    setTodoDueDate: (state, action: PayloadAction<string>) => {
      state.form.dueDate = action.payload
    },
    setTodoUserId: (state, action: PayloadAction<string>) => {
      state.form.userId = action.payload
    },
    setTodoImages: (state, action: PayloadAction<File[]>) => {
      state.form.images = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(getTodos.rejected, (state) => {
        state.isLoading = false
      })
  },
})

export const {
  openAddTodoDialog,
  openEditTodoDialog,
  closeTodoDialog,
  setTodoName,
  setTodoDescription,
  setTodoDueDate,
  setTodoUserId,
  setTodoImages,
} = todo2Slice.actions

export default todo2Slice.reducer