import { removeToken } from "@/lib/Token";
import { Link, Navigate, Outlet, useNavigate } from "react-router";
import { Button } from "../ui/button";

function Layout() {
  const naviget = useNavigate();

  function handleLogaut() {
    removeToken();
    naviget("/Login");
  }

  return (
    <div>
      <nav>
        <Button>
          <Link to={"/"}>Home</Link>
        </Button>
        <Button>
          <Link to={"/about"}>About</Link>
        </Button>
        <Button onClick={handleLogaut}>Logout</Button>
      </nav>
      <Outlet />
    </div>
  );
}

export default Layout;
