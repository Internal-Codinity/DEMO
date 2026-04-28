import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="profile-container animate-pulse">
      <div className="profile-gradient-bg opacity-30"></div>
      <div className="profile-content space-y-8">
        <Skeleton className="h-[100px] w-full rounded-xl" />
        <Skeleton className="h-[300px] w-full rounded-xl" />
        <Skeleton className="h-[200px] w-full rounded-xl" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
        <Skeleton className="h-[300px] w-full rounded-xl" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
        <Skeleton className="h-[200px] w-full rounded-xl" />
      </div>
    </div>
  )
}
