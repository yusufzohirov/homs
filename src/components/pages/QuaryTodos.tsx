import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  useAddTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
  useGetUsersQuery,
  useUpdateTodoMutation,
} from '../reducers/user'
import { Button } from '../ui/button'
import { Dialog, DialogContent } from '../ui/dialog'
import { Input } from '../ui/input'

type TodoForm = {
  name: string
  description: string
  isCompleted: string
  priority: string
  dueDate: string
  userId: string
}

function QuaryTodos() {
  const [page, setPage] = useState(1)
  const [dialog, setDialog] = useпшеState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const {
    data: todosData,
    isLoading,
    isError,
    refetch,
  } = useGetTodosQuery({ page, pageSize: 10 })

  const { data: usersData } = useGetUsersQuery(null)

  const [addTodo] = useAddTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()
  const [updateTodo] = useUpdateTodoMutation()

  const { register, handleSubmit, reset } = useForm<TodoForm>()

  const openNew = () => {
    setEditingId(null)
    reset({
      name: '',
      description: '',
      isCompleted: 'false',
      priority: 'low',
      dueDate: '',
      userId: '',
    })
    setDialog(true)
  }

  const openEdit = (todo: any) => {
    setEditingId(todo.id)
    reset({
      name: todo.name,
      description: todo.description ?? '',
      isCompleted: String(todo.isCompleted),
      priority: todo.priority,
      dueDate: todo.dueDate?.slice(0, 10) ?? '',
      userId: String(todo.userId),
    })
    setDialog(true)
  }

  const onSubmit = async (values: TodoForm) => {
    const todo = {
      name: values.name,
      description: values.description,
      isCompleted: values.isCompleted === 'true',
      priority: values.priority,
      dueDate: values.dueDate,
      userId: Number(values.userId),
    }

    if (editingId === null) {
      await addTodo(todo).unwrap()
    } else {
      await updateTodo({ id: editingId, ...todo }).unwrap()
    }

    setDialog(false)
    setEditingId(null)
    reset()
    refetch()
  }

  const onDelete = async (id: number) => {
    await deleteTodo(id).unwrap()
    refetch()
  }

  if (isLoading) return <p>Loading tasks...</p>
  if (isError) return <p>Could not load tasks.</p>

  return (
    <>
      <Button onClick={openNew}>New task</Button>

      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input
              {...register('name', { required: true })}
              placeholder="Name"
            />

            <Input
              {...register('description')}
              placeholder="Description"
            />

            <Input
              type="date"
              {...register('dueDate', { required: true })}
            />

            <select {...register('priority', { required: true })}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <select {...register('isCompleted')}>
              <option value="false">Not completed</option>
              <option value="true">Completed</option>
            </select>

            <select {...register('userId', { required: true })}>
              <option value="">Choose user</option>
              {usersData?.data?.map((user: any) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>

            <Button type="submit">
              {editingId === null ? 'Add' : 'Save'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {todosData?.data?.map((todo: any) => (
        <div key={todo.id}>
          <h2>{todo.name}</h2>
          <p>{todo.description}</p>
          <p>{todo.isCompleted ? 'Completed' : 'Not completed'}</p>
          <p>Priority: {todo.priority}</p>
          <p>Due: {todo.dueDate}</p>

          <Button onClick={() => openEdit(todo)}>Edit</Button>
          <Button onClick={() => onDelete(todo.id)}>Delete</Button>
        </div>
      ))}

      <Button
        disabled={page <= 1}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </Button>

      <span>
        Page {todosData?.page ?? page} of {todosData?.totalPages ?? 1}
      </span>

      <Button
        disabled={page >= (todosData?.totalPages ?? 1)}
        onClick={() => setPage(page + 1)}
      >
        Next
      </Button>
    </>
  )
}

export default QuaryTodos