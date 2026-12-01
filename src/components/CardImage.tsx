import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  city: string;
};

type CardImageProps = {
  data: User;
  onEdit: (data: User) => void;
  onDelete: (id: number) => void;
};

export function CardImage({ data, onEdit, onDelete }: CardImageProps) {
  return (
    <Card>
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">{data.role}</Badge>
        </CardAction>
        <CardTitle>{data.name}</CardTitle>
        <CardDescription>
          {data.email} · {data.city}
        </CardDescription>
      </CardHeader>
      <CardFooter className="gap-2">
        <Button variant="outline" onClick={() => onEdit(data)}>
          Edit
        </Button>
        <Button variant="destructive" onClick={() => onDelete(data.id)}>
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}