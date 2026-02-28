"use client"

import { useTRPC } from "@/trpc/client"
import { useQuery } from "@tanstack/react-query"

const page = () => {
  const trpc = useTRPC()
  const {data}=useQuery(trpc.hello.queryOptions({text:"Rishabh"}))
  return (
    <div className="font-bold text-rose-500">
      {JSON.stringify(data,null,2)}
    </div>
  )
}

export default page