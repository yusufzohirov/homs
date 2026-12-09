import { useEffect, type FormEvent } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import {
  addData,
  closeUserDialog,
  deleteData,
  editData,
  getData,
  openAddUserDialog,
  openEditUserDialog,
  setUserAge,
  setUserName,
  setUserStatus,
} from "../reducers/todo"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"

function TodoPage() {
  const dispatch = useDispatch<AppDispatch>()
  const { data, isLoading, isDialogOpen, editingId, form } = useSelector(
    (state: RootState) => state.todo,
  )

  useEffect(() => {
    dispatch(getData())
  }, [dispatch])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const user = {
      name: form.name,
      age: Number(form.age),
      status: form.status,
    }

    try {
      if (editingId === null) {
        await dispatch(addData(user)).unwrap()
      } else {
        await dispatch(editData({ id: editingId, ...user })).unwrap()
      }

      dispatch(closeUserDialog())
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Users</h1>

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          if (!open) dispatch(closeUserDialog())
        }}
      >
        <Button type="button" onClick={() => dispatch(openAddUserDialog())}>
          New User
        </Button>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingId === null ? "Add user" : "Edit user"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <Input
              value={form.name}
              onChange={(event) => dispatch(setUserName(event.target.value))}
              placeholder="Name"
              required
            />

            <Input
              type="number"
              min="0"
              max="120"
              value={form.age}
              onChange={(event) => dispatch(setUserAge(event.target.value))}
              placeholder="Age"
              required
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.status}
                onChange={(event) =>
                  dispatch(setUserStatus(event.target.checked))
                }
              />
              Active
            </label>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => dispatch(closeUserDialog())}
              >
                Cancel
              </Button>

              <Button type="submit">
                {editingId === null ? "Add" : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((user) => (
            <article key={user.id} className="space-y-2 rounded-2xl border p-4">
              <h2 className="font-semibold">{user.name}</h2>
              <p>Age: {user.age}</p>
              <p>{user.status ? "Active" : "Inactive"}</p>
              <p>{user.createdAt}</p>

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => dispatch(openEditUserDialog(user))}
                >
                  Edit
                </Button>

                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => dispatch(deleteData(user.id))}
                >
                  Delete
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default TodoPage