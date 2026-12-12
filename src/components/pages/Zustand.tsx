import { useEffect, useState } from "react"
import { useData } from "./Funck"
import { Button } from "../ui/button"
import { Dialog, DialogContent } from "../ui/dialog"
import { Input } from "../ui/input"



function Zustand() {
  const { todos, getTodos,deleteTodos,users} = useData()

  const [dilog,setDialog]=useState(false)

  useEffect(() => {
    getTodos()
  }, [])


  const handleSubmit=(event)=>{
     event.preventDefault()
     const formData=new FormData()
     formData.append("images",event.target.images.file[0])
     formData.append("name",event.target.name.value)
     formData.append("description",event.target.description.value)
     formData.append("priority",event.target.priority.value)
     formData.append("dueDate",event.target.dueDate.value)
     
     
  }


  return (
<>
    <div>

  <Button onClick={()=>setDialog(true)}>new ADD</Button>

   <Dialog open={dilog} onOpenChange={setDialog}>
    <DialogContent>
      <form onSubmit={handleSubmit}>
        <Input type="file" name="images " placeholder="images "/>
        <Input name="name" placeholder="name"/>
        <Input name="description " placeholder="description "/>
        <Input name="priority " placeholder="priority "/>
        <Input name="dueDate " placeholder="dueDate "/>
   <select name="userId" >
    {
      users.map((e)=>{
        return(
          <option value={e.id}>
            {e.name}
          </option>
        )
      })
    }
   </select>

        <Button type="submit">submit</Button>
      </form>
    </DialogContent>
   </Dialog>
    </div>



    <div>
      {todos.map((e) => (
        <div key={e.id}>
          <h1>{e.name}</h1>
          <Button onClick={()=>deleteTodos(e.id)}>delete</Button>
        </div>
      ))}
    </div>
      </>
  )
}

export default Zustand