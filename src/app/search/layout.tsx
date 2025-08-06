//@ts-nocheck

import FilterSidebar from "@/components/filter-side-bar";
import { RadioGroup } from "@radix-ui/themes";


export default function Layout({ Children }) {
  return (
    <div className="flex items-start px-10 gap-10 max-h-[100vh] overflow-y-hidden">
        <FilterSidebar />
      {Children}
    </div>
  );
}
