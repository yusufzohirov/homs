import React from "react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";

function Header() {
  return (
    <div>
      <Button>
        <NavLink to={"/"}>Home</NavLink>
      </Button>
      <Button>
        <NavLink to={"/login"}>Login</NavLink>
      </Button>
      <Button>
        <NavLink to={"/About"}>About</NavLink>
      </Button>
    </div>
  );
}

export default Header;
