import { useState } from "react";
import {
  useAddTodoMutation,
  useDleteTodosMutation,
  useEditTodoMutation,
  useGetTodosQuery,
  useGetUserQuery,
} from "./QuaryTodos";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Dialog, DialogContent } from "../ui/dialog";
import { useForm } from "react-hook-form";

function Home() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const { data, refetch } = useGetTodosQuery({ page, pageSize });
  const [deletTodos] = useDleteTodosMutation();
  const [dialog, setDialog] = useState(false);
  const { data: usersData } = useGetUserQuery(null);
  const { register, handleSubmit, reset } = useForm();

  const [idx, setIdx] = useState(null);
  const [uptodos] = useEditTodoMutation();
  const [addTodo] = useAddTodoMutation();

  const ondelete = async (id: number) => {
    await deletTodos(id);
    refetch();
  };

  const onSubmit = async (obj: any) => {
    try {
      if (idx === null) {
        const formData = new FormData();

        const file = obj.images?.[0];
        if (file) {
          formData.append("images", file);
        }
        formData.append("name", obj.name);
        formData.append("description", obj.description);
        formData.append("isCompleted", obj.isCompleted);
        formData.append("priority", obj.priority);
        formData.append("dueDate", obj.dueDate);
        formData.append("userId", obj.userId);

        await addTodo(formData).unwrap();
      } else {
        const todo = {
          name: obj.name,
          description: obj.description,
          isCompleted: obj.isCompleted === "true",
          priority: obj.priority,
          dueDate: obj.dueDate || null,
          userId: Number(obj.userId),
        };

        await uptodos({ id: idx, todo }).unwrap();
      }

      setDialog(false);
      setIdx(null);
      reset();
    } catch (error) {
      console.log("server error", error);
    }
  };

  const openNew = () => {
    setIdx(null);
    reset();
    setDialog(true);
  };

  const openEdit = (todo: any) => {
    setIdx(todo.id);
    reset({
      name: todo.name,
      description: todo.description,
      isCompleted: String(todo.isCompleted),
      priority: todo.priority,
      dueDate: todo.dueDate,
      userId: String(todo.userId),
    });
    setDialog(true);
  };

  return (
    <div>
      <div className="flex w-150 gap-10 p-10">
        <Button onClick={openNew}>New Add</Button>
        <Input placeholder="serched..." />

        <Dialog open={dialog} onOpenChange={setDialog}>
          <DialogContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                {...register("images", { required: idx === null })}
                type="file"
              />
              <Input {...register("name")} placeholder="name" />
              <Input {...register("description")} placeholder="description" />
              <select {...register("isCompleted")}>
                <option value="false">Not completed</option>
                <option value="true">Completed</option>
              </select>
              <select {...register("priority")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <Input
                {...register("dueDate")}
                placeholder="dueDate"
                type="date"
              />
              <Input
                {...register("updatedAt")}
                placeholder="updatedAt"
                type="date"
              />
              <select {...register("userId", { required: true })}>
                <option value="">Choose user</option>
                {usersData?.data?.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
              <button type="submit">Submit</button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <Table>
        <TableCaption>Todos</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>images</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>description</TableHead>
            <TableHead>Completed</TableHead>
            <TableHead>priority</TableHead>
            <TableHead>dueDate</TableHead>
            <TableHead>updatedAt</TableHead>
            <TableHead>userId</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.data?.map((e) => (
            <TableRow key={e.id}>
              <TableCell>
                {e.images?.map((img) => (
                  <img src={img.url} width={40} />
                ))}
              </TableCell>
              <TableCell>{e.name}</TableCell>
              <TableCell>{e.description}</TableCell>
              <TableCell>
                {e.isCompleted ? "Completed" : "Not completed"}
              </TableCell>
              <TableCell>{e.priority}</TableCell>
              <TableCell>{e.dueDate}</TableCell>
              <TableCell>{e.updatedAt}</TableCell>
              <TableCell>{e.userId}</TableCell>
              <TableCell>
                <Button onClick={() => ondelete(e.id)}>Dlete</Button>
                <Button onClick={() => openEdit(e)}>Edit</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow></TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}

export default Home;
