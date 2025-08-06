//@ts-nocheck

import JobCard from "@/components/cards/job-cards";
import FilterSidebar from "@/components/filter-side-bar";
import data from "@/data";



export default function Home() {
  // const jobs = data?.data;
  return (
    <div className="border-12 bg-gray-800 flex h-auto  gap-5 py-10">
    

     <FilterSidebar/>

      <div className="w-full">
        <JobCard/>
      </div>
    
    </div>
  );
}

// import Jobcards from '@/components/cards/job-cards';
// import data from '@/data'
// import React from 'react'

// const page = () => {

//   const jobs = data?.data;
//   return (
//     <div>
//      <Jobcards/>
//     </div>
//   )
// }

// export default page
 