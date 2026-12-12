import axios from "axios";
import { atom } from "jotai";
import { create } from "zustand";
import { atomWithRefresh } from "jotai/utils";

const api = "https://to-dos-api.softclub.tj/api/todos";

export const getDataAtom = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(api);
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
});

export const deleteDataAtoum = atom(null, async (get, set, id: number) => {
  try {
    await axios.delete(api + "/" + id);
    set(getDataAtom);
  } catch (error) {
    console.error(error);
  }
});

export const addDataAtom = atom(null, async (get, set, todo: any) => {
  try {
    const formData = new FormData();
    formData.append("name", todo.name);
    formData.append("description", todo.description);
    formData.append("userId", String(todo.userId));
    formData.append("images", todo.image);
    await axios.post(api, formData);
    set(getDataAtom);
  } catch (error) {
    console.error(error);
  }
});

export const getUsersAtom = atom(async () => {
  try {
    const { data } = await axios.get(
      "https://to-dos-api.softclub.tj/api/users",
    );
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
});

export const editDataAtom = atom(null, async (get, set, todo: any) => {
  try {
    await axios.put(api + "/" + todo.id, {
      name: todo.name,
      description: todo.description,
      userId: Number(todo.userId),
    });
    set(getDataAtom);
  } catch (error) {
    console.error(error);
  }
});







export const useData=create((set,get)=>({
todos:[],
users:[],


getTodos: async ()=>{
  try {

    const {data}=await axios.get(api)
    set({todos:data.data})
    
  } catch (error) {
    console.error(error);
    
  }
},

getUsers: async ()=>{
  try {
    const {data}=await axios.get("https://to-dos-api.softclub.tj/api/users")
    set({users:data})
    
  } catch (error) {
    console.error(error);
    
  }
},

deleteTodos: async (id:number)=>{
  try {
    await axios.delete(api+"/"+id)
    get().getTodos() 
  } catch (error) {
    console.error(error);
    
  }
}


}))




export const useData=create((set,get))




