"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const rows = [
  { name: "Ava Patel", email: "ava@school.edu", role: "Student", status: "active" },
  { name: "Noah Kim", email: "noah@school.edu", role: "TA", status: "inactive" },
  { name: "Mia Chen", email: "mia@school.edu", role: "Student", status: "active" },
  { name: "Liam Jones", email: "liam@school.edu", role: "Instructor", status: "inactive" },
  { name: "Zoe Rivera", email: "zoe@school.edu", role: "Student", status: "active" },
]

export default function Page4() {
  const [filter, setFilter] = useState("all")
  const filtered = useMemo(
    () => rows.filter((r) => (filter === "all" ? true : r.status === filter)),
    [filter]
  )

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Page 4 — Data Display</h1>
        <p className="text-muted-foreground">
          This page demonstrates shadcn&apos;s <code>Table</code>, <code>Badge</code>, and{" "}
          <code>Tabs</code> components. The tabs filter the table rows by status on the
          client side.
        </p>
      </div>

      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="inactive">Inactive</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((user) => (
              <TableRow key={user.email}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Badge variant={user.status === "active" ? "default" : "secondary"}>
                    {user.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
