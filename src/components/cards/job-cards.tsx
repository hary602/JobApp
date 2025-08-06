// @ts-nocheck
import data from "@/data";
import { Avatar, Badge, Card, Flex, Text, Button, Box } from "@radix-ui/themes";
import { ThickChevronRightIcon } from "@radix-ui/themes";
import Link from "next/link";



export default function JobCard() {

  const jobs = data?.data;
console.log(jobs);

  return (
    <div className="flex flex-wrap justify-center w-full gap-3 ">
      {jobs?.map((job) => {
        return (
          <Card key={job.job_id} className="bg-green-400 p-4 rounded-xl shadow-md flex flex-col w-full max-w-[27rem]   justify-between min-h-[250px]">
            {/* Header: Job Title and Employment Type */}
            <div className="flex items-start justify-between mb-2">
              <p className="text-lg font-semibold text-gray-800">
                {job.job_title}
              </p>
              <Badge color="blue">{job.job_employment_type}</Badge>
            </div>

            {/* Description */}
            <div className="flex-1 mb-3">
              <Text className="text-sm text-gray-700 line-clamp-4">
                {job.job_description}
              </Text>
            </div>

            {/* Location */}
            <Badge color="blue" className="w-fit mb-3">
              {job.job_location}
            </Badge>

            {/* Footer: Employer Info and Button */}
            <div className="flex items-center justify-between">
              {/* Employer Info */}
              <Box>
                <Card className="p-1 bg-white">
                  <Flex gap="3" align="center">
                    {job.employer_logo && (
                      <Avatar
                        size="3"
                        src={job.employer_logo}
                        radius="full"
                        fallback="T"
                      />
                    )}
                    <Text
                      as="div"
                      size="2"
                      weight="bold"
                      className="text-gray-900"
                    >
                      {job.employer_name}
                    </Text>
                  </Flex>
                </Card>
              </Box>

              {/* View Details Button */}
              <Link href={`/job/${job.job_id}`}>
                <Button className="flex items-center gap-2 bg-blue-600 text-white hover:bg-blue-700 transition">
                  <Text className="text-white">View Job Details</Text>
                  <ThickChevronRightIcon />
                </Button>
              </Link>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

// import data from '@/data'
// import React from 'react'

// const Jobcards = () => {

//   const jobs = data?.data;

//   return (
//     <div>
//       {
//         jobs.map((job, id)=>{
//           return(
//             <div key={id}>
//               <h1>{job.job_title}</h1>
//             </div>
//           )
//         })
//       }
//     </div>
//   )
// }

// export default Jobcards