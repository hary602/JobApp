'use client'
import { Avatar, Heading } from "@radix-ui/themes";
import {  Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import UserDropDown from "./user-drop-down";

export default function Header() {
    const router = useRouter();
  const [input, setInput] = useState("");
  function handleSubmit(){
    router.push("/search?q="+input)
  }

  return (
    <header className="h-[10vh] px-10 sticky top-0 bg-lime-300 z-50 flex items-center justify-between ">
      <div className="flex items-center gap-5">
        <Avatar
          size={"3"}
          fallback={"3"}
          radius="full"
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEsCZgxuKQgt0jZEynTti6wfSLpIxdkqNiqQ&s"
          }
        />
        <Heading>Job Sathi</Heading>
      </div>

      <div className="flex gap-2">
        <div>
          <input
            type="search"
            placeholder="Search"
            id="search"
            className="rounded-2xl  border-2 border-solid border-black w-100"
            value={input}
            onChange={(e)=> setInput(e.target.value)}
          ></input>
        </div>
        <Search onClick={handleSubmit}/>
      </div>

      <div>
        
        <UserDropDown />
      </div>
    </header>
  );
}
