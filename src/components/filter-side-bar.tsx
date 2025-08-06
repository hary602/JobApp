"use client"; // 

import { Card, RadioGroup,Text } from "@radix-ui/themes";
import { useState } from "react";

export default function FilterSidebar() {
  const [JObType, setJobType] = useState("3");
  const [employmentType, setEmploymentType] = useState("full-time");

  return (
    <div className="w-[15rem] py-1 text-white overflow-x-hidden" >
      
      <Card>
        <Text  className="font-semibold"> Job Type: </Text>
      <RadioGroup.Root
        name="example"
        value={JObType}
        onValueChange={(value) => setJobType(value)}>
        <RadioGroup.Item value="1" onClick={() => setJobType("1")}>
          <Text>Remote</Text>
        </RadioGroup.Item>
        <RadioGroup.Item value="2"  onClick={() => setJobType("1")}>
          <Text>On-site</Text>
        </RadioGroup.Item>
        <RadioGroup.Item value="3"  onClick={() => setJobType("1")}>
          <Text>Hybrid</Text>
        </RadioGroup.Item>
      </RadioGroup.Root>
      </Card>
      <Card>
        <Text className="font-semibold"> Employer Type: </Text>
      <RadioGroup.Root
        name="example"
        value={employmentType}
        onValueChange={(value) => setEmploymentType(value)}>
        <RadioGroup.Item value="full-time"  onClick={() => setEmploymentType("full-time")}>
          <Text>Full Time</Text>
        </RadioGroup.Item>
        <RadioGroup.Item value="part-time"  onClick={() => setEmploymentType("part-time")}>
          <Text>Part Time</Text>
        </RadioGroup.Item>
        <RadioGroup.Item value="contractor"  onClick={() => setEmploymentType("contractor")}>
          <Text>Contractor</Text>
        </RadioGroup.Item>
      </RadioGroup.Root>
      </Card>
    </div>
  );
}