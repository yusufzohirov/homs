import axios from "axios"
import { useCallback, useEffect, useState, type FormEvent, type ChangeEvent } from "react"
import { CardImage, type User as UserRecord } from "../CardImage"
import { getToken } from "@/lib/Token"
import { Button } from "../ui/button"

const userApi = "https://test-swagger-2ph6.onrender.com/users"

function getAuthHeaders() {
  return { Authorization: "Bearer " + (getToken() ?? "") }
}

const emptyForm = { name: "", email: "", role: "", city: "" }

function User() {
  const [users, setUsers] = useState<UserRecord[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const getUsers = useCallback(async () => {
    try {
      setError(null)
      const response = await axios.get<UserRecord[] | { data: UserRecord[] }>(
        userApi,
        { headers: getAuthHeaders() },
      )
      const result = response.data
      setUsers(Array.isArray(result) ? result : result.data)
    } catch {
      setError("Не удалось загрузить пользователей. Попробуйте ещё раз.")
    }
  }, [])

  useEffect(() => {
    void getUsers()
  }, [getUsers])

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target
    setForm((oldForm) => ({ ...oldForm, [name]: value }))
  }

  function handleEdit(user: UserRecord) {
    setEditingId(user.id)
    setForm({ name: user.name, email: user.email, role: user.role, city: user.city })
  }

  function clearForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      setLoading(true)
      setError(null)
      if (editingId === null) {
        await axios.post(userApi, form, { headers: getAuthHeaders() })
      } else {
        await axios.put(userApi + "/" + editingId, form, { headers: getAuthHeaders() })
      }
      clearForm()
      await getUsers()
    } catch {
      setError("Не удалось сохранить пользователя. Проверьте данные и попробуйте ещё раз.")
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id: number) {
    try {
      setError(null)
      await axios.delete(userApi + "/" + id, { headers: getAuthHeaders() })
      await getUsers()
    } catch {
      setError("Не удалось удалить пользователя. Попробуйте ещё раз.")
    }
  }

  return (
    <section className="space-y-4 p-6">
      <h1 className="text-2xl font-semibold">Пользователи</h1>
      <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
        <input className="h-10 rounded-md border bg-background px-3" name="name" value={form.name} onChange={handleChange} placeholder="Имя" required />
        <input className="h-10 rounded-md border bg-background px-3" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Электронная почта" required />
        <input className="h-10 rounded-md border bg-background px-3" name="role" value={form.role} onChange={handleChange} placeholder="Роль" required />
        <input className="h-10 rounded-md border bg-background px-3" name="city" value={form.city} onChange={handleChange} placeholder="Город" required />
        <div className="flex gap-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Сохраняю..." : editingId === null ? "Добавить пользователя" : "Сохранить изменения"}
          </Button>
          {editingId !== null && <Button type="button" variant="outline" onClick={clearForm}>Отмена</Button>}
        </div>
      </form>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <CardImage data={users} onDelete={handleDelete} onEdit={handleEdit} />
    </section>
  )
}

export default User
