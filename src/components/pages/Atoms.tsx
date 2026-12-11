import { useState } from "react"
import { useAtomValue, useSetAtom } from "jotai"
import { Button } from "../ui/button"
import { addDataAtom, deleteDataAtoum, editDataAtom, getDataAtom, getUsersAtom } from "./Funck"

function Atoms() {
  const data = useAtomValue(getDataAtom)
  const usersData = useAtomValue(getUsersAtom)
  const deleteTodo = useSetAtom(deleteDataAtoum)
  const addTodo = useSetAtom(addDataAtom)
  const editTodo = useSetAtom(editDataAtom)

  const users = Array.isArray(usersData) ? usersData : usersData?.data ?? []

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [userId, setUserId] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [editId, setEditId] = useState<number | null>(null)

  const submit = async () => {
    if (!name.trim() || !description.trim() || !userId) return
    if (editId) {
      await editTodo({ id: editId, name, description, userId, image })
    } else {
      if (!image) return
      await addTodo({ name, description, userId, image })
    }
    setName("")
    setDescription("")
    setUserId("")
    setImage(null)
    setEditId(null)
  }

  return (
    <div>
      <input placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="description" value={description} onChange={(e) => setDescription(e.target.value)} />

      <select value={userId} onChange={(e) => setUserId(e.target.value)}>
        <option value="">Select user</option>
        {users.map((u: any) => (
          <option key={u.id} value={u.id}>
            {u.userName ?? u.name ?? u.id}
          </option>
        ))}
      </select>

      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] ?? null)} />
      <Button onClick={submit}>{editId ? "save" : "add"}</Button>

      {data?.data?.map((e: any) => (
        <div key={e.id}>
          <h1>{e.name}</h1>
          <p>{e.description}</p>
          <Button onClick={() => deleteTodo(e.id)}>delete</Button>
          <Button
            onClick={() => {
              setEditId(e.id)
              setName(e.name)
              setDescription(e.description)
              setUserId(String(e.userId ?? ""))
            }}
          >
            edit
          </Button>
        </div>
      ))}
    </div>
  )
}

export default Atoms