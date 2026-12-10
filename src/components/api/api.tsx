import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = "https://to-dos-api.softclub.tj/api/todos";

export const getData = createAsyncThunk("todo/getData", async () => {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.error(error);
  }
});

export const deleteData = createAsyncThunk(
  "todo/deleteData",
  async (id, { dispatch }) => {
    try {
      const { data } = await axios.delete(api + "/" + id);
      dispatch(getData());
      return data;
    } catch (error) {
      console.error(error);
    }
  },
);

export const addData = createAsyncThunk(
  "todo/addData",
  async (user, { dispatch }) => {
    try {
      await axios.post(api, user);
      dispatch(getData());
    } catch (error) {
      console.error(error);
    }
  },
);

export const getUsers = createAsyncThunk("todo/getUsers", async () => {
  try {
    const { data } = await axios.get(
      "https://to-dos-api.softclub.tj/api/users",
    );
    return data;
  } catch (error) {
    console.error(error);
  }
});


export const editData = createAsyncThunk(
  "todo/editData",
  async (obj: { id: number; users: object }, { dispatch }) => {
    try {
      await axios.put(`${api}/${obj.id}`, obj.users,{
        headers:{"Content-Type":"application/json"}
      });
      dispatch(getData());
    } catch (error) {
        console.error(error);
      }
    }
  
);