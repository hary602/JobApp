import { DropdownMenu } from "@radix-ui/themes";
import { CircleUserRound } from "lucide-react";
import Link from "next/link";

export default function UserDropDown() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger >
        <button
          className="p-2 rounded-full hover:bg-gray-300 transition-colors duration-200 cursor-pointer" >
          <CircleUserRound size={32} />
        </button>
      </DropdownMenu.Trigger >

      <DropdownMenu.Content className="bg-black text-white p-2 rounded-lg shadow-lg">
        <DropdownMenu.Item shortcut="⌘ E" asChild>
          <Link href="/add-job">Add a new job</Link>
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item shortcut="⌘ E" asChild>
          <Link href="/login">Login</Link>
        </DropdownMenu.Item>
        <DropdownMenu.Item shortcut="⌘ E" asChild>
          <Link href="/logout">Logout</Link>
        </DropdownMenu.Item>
        <DropdownMenu.Item shortcut="⌘ E" asChild>
          <Link href="/signup">SignUp</Link>
        </DropdownMenu.Item>
      </DropdownMenu.Content>

    </DropdownMenu.Root>
  );
}
