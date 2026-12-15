import { useAddUserMutation, useDelteUserMutation, useGetUsersQuery, useUpdateUserMutation } from '../reducers/user'
import { Button } from '../ui/button'
import { useForm } from 'react-hook-form'
import { Dialog, DialogContent } from '../ui/dialog'
import { Input } from '../ui/input'
import { useState } from 'react'




function Quary() {

    const {data,refetch}=useGetUsersQuery(null)
    const [deletUser]=useDelteUserMutation()   
    const [addUser]=useAddUserMutation()   
    const [edituser]=useUpdateUserMutation()   
   const {register,handleSubmit,reset}=useForm() 
   const [dialog,setDialog]=useState(false)
  const [idx,setIdx]=useState(null)
     async function handeleDelete(id) {
        await deletUser(id)
        refetch()
    }
  

    const onsubmit=async (obj)=>{
        const  user={
            ...obj,
            age:Number(obj.age),
            status:obj.status=="true"
        }

        if(idx===null){
            await addUser(user)
        }
        else{
            await edituser({id:idx, ...user})
        }

        reset()
        setIdx(null)
        setDialog(false)
        refetch()

    }


    

    const openNew=()=>{
        setIdx(null)
        reset({name:"",age:"", status:"true"})
        setDialog(true)
    }

    const openEdit=(user)=>{
        setIdx(user.id)
        reset({
            name:user.name,
            age:String(user.age),
            status:String(user.status)
        })

        setDialog(true)
    }



  return (
  <>

<div>
    <Button onClick={openNew}>New Add</Button>
  <Dialog open={dialog} onOpenChange={setDialog}>
    <DialogContent>
        <form  onSubmit={handleSubmit(onsubmit)}>
        <Input {...register("name",{required:true})} placeholder='name'/>
        <Input type='number' {...register("age",{required:true})} placeholder='age'/>

        <select name='status'>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
        </select>
        <Button type='submit'>{idx===null?"Add":"Edit"}</Button>
        </form>
    </DialogContent>
  </Dialog>

</div>




    {
        data?.data?.map((e)=>{
            return <div key={e.id}>
                <h1>{e.name}</h1>
                <p>{e.age}</p>
                <p>{e.status===true?"Active":"Inactive"}</p>
                <Button onClick={()=>handeleDelete(e.id)}>Delete</Button>
                <Button onClick={()=>openEdit(e)}>edit</Button>
            </div>
        })
    }

  </>
  )
}

export default Quary
