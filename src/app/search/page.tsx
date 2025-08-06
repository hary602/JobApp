//@ts-nocheck

import JobCard from "@/components/cards/job-cards";
import data from "@/data";



export default function Home() {
  const jobs = data?.data;
  console.log(jobs);
  
  return (
    <div className="border-12 bg-gray-800">
    <main className="flex flex-col gap-2">

      <div className=" flex flex-wrap justify-center gap-2 py-10 h-full overflow-auto ">
      {jobs.map((job) => {
        return (
          <JobCard fromsearch={true} key={job.job_id} job={job}/>
        );
      })}
      </div>
    </main>
    </div>
  );
}
 