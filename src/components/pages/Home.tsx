import { getToken } from "@/lib/Token";
import axios from "axios";
import { useEffect, useState } from "react";
import { CardImage } from "../CardImage";

const api = "https://test-swagger-2ph6.onrender.com/auth/me";

type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  city: string;
};

function Home() {
  const [data, setData] = useState<User | null>(null);

  async function getUsers() {
    try {
      const { data } = await axios.get(api, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      setData(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers();
  }, []);




  function handleEdit(u:User) {
    console.log("Edit",u);
  }

  function  handleDelete(id:number) {
    console.log("delete",id);
    
  }



  if (!data) return <div>Loading....</div>;

  return (
    <div>
      <CardImage
        key={data.id}
        data={data}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default Home;
