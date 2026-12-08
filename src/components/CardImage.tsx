import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "./ui/button"

export type User = {
  id: number
  name: string
  email: string
  role: string
  city: string
}

type CardImageProps = {
  data: User[]
  onDelete: (id: number) => void
  onEdit: (user: User) => void
}

export function CardImage({ data, onDelete, onEdit }: CardImageProps) {
  return (
    <Table>
      <TableCaption>Список пользователей</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Имя</TableHead>
          <TableHead>Электронная почта</TableHead>
          <TableHead>Роль</TableHead>
          <TableHead>Город</TableHead>
          <TableHead>Действия</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.role}</TableCell>
            <TableCell>{user.city}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={() => onEdit(user)}>
                  Изменить
                </Button>
                <Button type="button" variant="destructive" onClick={() => onDelete(user.id)}>
                  Удалить
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
