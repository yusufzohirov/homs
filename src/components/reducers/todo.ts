import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"
import axios from "axios"
import type { ApiResponse } from "../../types"

const api = "https://to-dos-api.softclub.tj/api/users"

interface User {
  id: number
  name: string
  age: number
  status: boolean
  createdAt: string
}

interface UserForm {
  name: string
  age: string
  status: boolean
}

type UserInput = {
  name: string
  age: number
  status: boolean
}

type UserUpdate = UserInput & {
  id: number
}

interface UserState {
  data: User[]
  isLoading: boolean
  isDialogOpen: boolean
  editingId: number | null
  form: UserForm
}

const initialState: UserState = {
  data: [],
  isLoading: false,
  isDialogOpen: false,
  editingId: null,
  form: {
    name: "",
    age: "",
    status: true,
  },
}

export const getData = createAsyncThunk("users/getData", async () => {
  const { data } = await axios.get<ApiResponse<User[]>>(api)
  return data.data
})

export const addData = createAsyncThunk(
  "users/addData",
  async (newUser: UserInput, { dispatch }) => {
    await axios.post(api, newUser)
    await dispatch(getData()).unwrap()
  },
)

export const editData = createAsyncThunk(
  "users/editData",
  async (editedUser: UserUpdate, { dispatch }) => {
    const { id, ...user } = editedUser
    await axios.put(`${api}/${id}`, user)
    await dispatch(getData()).unwrap()
  },
)

export const deleteData = createAsyncThunk(
  "users/deleteData",
  async (id: number, { dispatch }) => {
    await axios.delete(`${api}/${id}`)
    await dispatch(getData()).unwrap()
  },
)

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    openAddUserDialog: (state) => {
      state.editingId = null
      state.form = { name: "", age: "", status: true }
      state.isDialogOpen = true
    },
    openEditUserDialog: (state, action: PayloadAction<User>) => {
      state.editingId = action.payload.id
      state.form = {
        name: action.payload.name,
        age: String(action.payload.age),
        status: action.payload.status,
      }
      state.isDialogOpen = true
    },
    closeUserDialog: (state) => {
      state.isDialogOpen = false
      state.editingId = null
      state.form = { name: "", age: "", status: true }
    },
    setUserName: (state, action: PayloadAction<string>) => {
      state.form.name = action.payload
    },
    setUserAge: (state, action: PayloadAction<string>) => {
      state.form.age = action.payload
    },
    setUserStatus: (state, action: PayloadAction<boolean>) => {
      state.form.status = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getData.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getData.fulfilled, (state, action) => {
        state.isLoading = false
        state.data = action.payload
      })
      .addCase(getData.rejected, (state) => {
        state.isLoading = false
      })
  },
})

export const {
  openAddUserDialog,
  openEditUserDialog,
  closeUserDialog,
  setUserName,
  setUserAge,
  setUserStatus,
} = userSlice.actions

export default userSlice.reducer