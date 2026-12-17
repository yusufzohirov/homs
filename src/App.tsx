import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import { Button } from './components/ui/button'
import { Dialog, DialogContent } from './components/ui/dialog'
import { Input } from './components/ui/input'

const api = "https://to-dos-api.softclub.tj/api/todos"
const PAGE_SIZE = 10

export default function App() {
  const [dialog, setDialog] = useState(false)
  const queryClient = useQueryClient()
  const bottomRef = useRef<HTMLDivElement | null>(null)

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["todos"],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const { data } = await axios.get(api, {
        params: { page: pageParam, pageSize: PAGE_SIZE },
      })
      return data
    },
    getNextPageParam: (lastPage, allPages) =>
      lastPage.data.length < PAGE_SIZE ? undefined : allPages.length + 1,
  })

  const todos = data?.pages.flatMap((p) => p.data) ?? []

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    })
    if (bottomRef.current) observer.observe(bottomRef.current)
    return () => observer.disconnect()
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const addTodo = useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await axios.post(api, formData)
      return data
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['todos'] })
      setDialog(false)
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    addTodo.mutate(new FormData(event.currentTarget))
  }

  if (isLoading) return <h1>Loading..</h1>
  if (error) return <h1>error.. {error.message}</h1>

  return (
    <>
      <Button onClick={() => setDialog(true)}>New</Button>

      <Dialog open={dialog} onOpenChange={setDialog}>
        <DialogContent>
          <form onSubmit={handleSubmit}>
            <Input name='images' type='file' />
            <Input name='name' placeholder='Name...' />
            <Input name='description' placeholder='Desc...' />
            <select name="userId">
              <option value="691">691</option>
            </select>
            <Button type='submit'>Save</Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className='flex flex-wrap gap-10'>
        {todos.map((e) => (
          <div key={e.id} className='border-2 rounded-2xl p-10'>
            <h1>{e.name}</h1>
            <Button>Delete</Button>
          </div>
        ))}
      </div>

      <div ref={bottomRef} className='h-10'>
        {isFetchingNextPage && 'Loading...'}
      </div>
    </>
  )
}