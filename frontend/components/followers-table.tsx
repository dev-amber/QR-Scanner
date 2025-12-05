"use client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { formatDistanceToNow } from "date-fns"

interface Follower {
  id: string
  name: string
  avatar: string
  initials: string
  followedAt: Date
}

const followersData: Follower[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    avatar: "/woman-profile-picture-avatar.jpg",
    initials: "SJ",
    followedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "2",
    name: "Michael Chen",
    avatar: "/man-profile-picture-avatar.jpg",
    initials: "MC",
    followedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    avatar: "/woman-profile-picture-avatar.jpg",
    initials: "ER",
    followedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
  {
    id: "4",
    name: "James Wilson",
    avatar: "/man-profile-picture-avatar.jpg",
    initials: "JW",
    followedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: "5",
    name: "Lisa Anderson",
    avatar: "/woman-profile-picture-avatar.jpg",
    initials: "LA",
    followedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "6",
    name: "David Martinez",
    avatar: "/man-profile-picture-avatar.jpg",
    initials: "DM",
    followedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
]

export function FollowersTable() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 font-semibold text-white">Name</th>
            <th className="text-left py-3 px-4 font-semibold text-white">Profile</th>
            <th className="text-left py-3 px-4 font-semibold text-white">Followed At</th>
          </tr>
        </thead>
        <tbody>
          {followersData.map((follower) => (
            <tr key={follower.id} className="border-b border-border hover:bg-muted/50 transition-colors">
              <td className="py-4 px-4 text-amber-100">{follower.name}</td>
              <td className="py-4 px-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={follower.avatar || "/placeholder.svg"} alt={follower.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground">{follower.initials}</AvatarFallback>
                </Avatar>
              </td>
              <td className="py-4 px-4 text-sm text-amber-100">
                {formatDistanceToNow(follower.followedAt, { addSuffix: true })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
