//@ts-nocheck
import { TextField } from "@radix-ui/themes";
import { CircleUserRound, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchInput() {
  
    const [input, setInput] = useState("");
    const router = useRouter()
  
    function handleKeyDown(e : KeyboardEvent){
        if(e.key === "Enter"){
            router.push("/search?q=+input")
        }
    }

  return (
    <div className="flex items-center gap-6">
      <TextField.Root onChange={e=>setInput(e=>target.value)} value={input} onKeyDown={handleKeyDown} placeholder="Search for Jobs...">
        <TextField.Slot>
          <Search height="20" width="20" />
        </TextField.Slot>
      </TextField.Root>
      <CircleUserRound size={44} />
    </div>
  );
}
