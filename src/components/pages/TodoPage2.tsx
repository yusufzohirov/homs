import { useEffect, type FormEvent } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store/store"
import {
  addTodo,
  closeTodoDialog,
  deleteTodo,
  editTodo,
  getTodos,
  openAddTodoDialog,
  openEditTodoDialog,
  setTodoDescription,
  setTodoDueDate,
  setTodoImages,
  setTodoName,
  setTodoUserId,
} from "../reducers/todo2"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog"
import { Input } from "../ui/input"

function TodoPage2() {
  const dispatch = useDispatch<AppDispatch>()

  const { data, isLoading, isDialogOpen, editingId, form } = useSelector(
    (state: RootState) => state.todo2,
  )

  const users = useSelector((state: RootState) => state.todo.data)

  useEffect(() => {
    dispatch(getTodos())
  }, [dispatch])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const todoFields = {
      name: form.name,
      description: form.description,
      dueDate: form.dueDate,
      userId: Number(form.userId),
    }

    try {
      if (editingId === null) {
        await dispatch(
          addTodo({
            ...todoFields,
            images: form.images,
          }),
        ).unwrap()
      } else {
        await dispatch(
          editTodo({
            id: editingId,
            ...todoFields,
          }),
        ).unwrap()
      }

      dispatch(closeTodoDialog())
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Todos</h1>

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {
          if (!open) dispatch(closeTodoDialog())
        }}
      >
        <Button type="button" onClick={() => dispatch(openAddTodoDialog())}>
          New Todo
        </Button>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingId === null ? "Add todo" : "Edit todo"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <Input
              value={form.name}
              onChange={(event) =>
                dispatch(setTodoName(event.target.value))
              }
              placeholder="Name"
              required
            />

            <textarea
              className="min-h-24 rounded-lg border bg-transparent p-3"
              value={form.description}
              onChange={(event) =>
                dispatch(setTodoDescription(event.target.value))
              }
              placeholder="Description"
              required
            />

            <Input
              type="date"
              value={form.dueDate}
              onChange={(event) =>
                dispatch(setTodoDueDate(event.target.value))
              }
              required
            />

            <select
              className="h-10 rounded-lg border bg-background px-3"
              value={form.userId}
              onChange={(event) =>
                dispatch(setTodoUserId(event.target.value))
              }
              required
            >
              <option value="">Select a user</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} (ID: {user.id})
                </option>
              ))}
            </select>

            {editingId === null && (
              <Input
                type="file"
                accept="image/*"
                multiple
                required
                onChange={(event) => {
                  dispatch(
                    setTodoImages(Array.from(event.target.files ?? [])),
                  )
                }}
              />
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => dispatch(closeTodoDialog())}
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
          {data.map((todo) => (
            <article key={todo.id} className="space-y-2 rounded-2xl border p-4">
              <h2 className="font-semibold">{todo.name}</h2>
              <p>{todo.description}</p>
              <p>{todo.isCompleted ? "Completed" : "Not completed"}</p>
              {todo.priority && <p>Priority: {todo.priority}</p>}
              {todo.dueDate && <p>Due: {todo.dueDate.slice(0, 10)}</p>}

              {todo.images?.map((image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt={todo.name}
                  className="h-32 w-full rounded object-cover"
                />
              ))}

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() => dispatch(openEditTodoDialog(todo))}
                >
                  Edit
                </Button>

                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => dispatch(deleteTodo(todo.id))}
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

export default TodoPage2