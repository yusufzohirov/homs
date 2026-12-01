import axios from "axios";
import { useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router";
import { saveToken } from "@/lib/Token";
export const api = "https://test-swagger-2ph6.onrender.com/auth/login";

type LoginForm = {
  email: string;
  password: string;
};

function Login() {


    const naviget=useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>();

  async function onSubmit(data: LoginForm) {
    try {
      const res=await axios.post(api,data);
      saveToken(res.data.token);
      naviget(-1)
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}
      className="grid w-62.5 mx-auto gap-5 p"
      >
        <Input
          placeholder="Email"
          {...register("email", { required: "Righte the email" })}
          />{" "}
        {errors.email && <p>{errors.email.message}</p>}
        <Input
          placeholder="Password"
          {...register("password", { required: "Righte the Password" })}
          />{" "}
        {errors.password && <p>{errors.password.message}</p>}
        <Button type="submit" disabled={isSubmitting}>
          Submit
        </Button>
      </form>
    </>
  );
}

export default Login;
