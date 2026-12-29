"use client"

import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import {
  IconDotsVertical,
  IconShieldCheck,
  IconTrash,
} from "@tabler/icons-react"

import type { AdminListItemDTO } from "@/actions/userManagement/listAdmins"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ROLE_LABELS } from "@/lib/permissions"

export interface AdminColumnContext {
  currentUserId: string | null
  onRequestDelete: (admin: AdminListItemDTO) => void
}

export function buildAdminColumns(
  ctx: AdminColumnContext
): ColumnDef<AdminListItemDTO>[] {
  return [
    {
      accessorKey: "fullName",
      header: "Name",
      cell: ({ row }) => {
        const isMe = ctx.currentUserId === row.original.identifier
        return (
          <div className="flex items-center gap-2">
            <span className="font-medium">
              {row.original.firstName} {row.original.lastName}
            </span>
            {isMe ? <Badge variant="outline">You</Badge> : null}
          </div>
        )
      },
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <span className="text-muted-foreground">{row.original.email}</span>
      ),
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => {
        const role = row.original.role
        return (
          <Badge variant="neutral">
            <IconShieldCheck size={12} />
            {ROLE_LABELS[role]}
          </Badge>
        )
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground tabular-nums">
          {format(new Date(row.original.createdAt), "dd MMM yyyy")}
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => {
        const admin = row.original
        const isMe = ctx.currentUserId === admin.identifier

        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground data-[state=open]:bg-muted"
                  aria-label={`Open actions for ${admin.firstName} ${admin.lastName}`}
                >
                  <IconDotsVertical size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Actions
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  disabled={isMe}
                  onSelect={(event) => {
                    event.preventDefault()
                    if (!isMe) ctx.onRequestDelete(admin)
                  }}
                >
                  <IconTrash size={14} />
                  {isMe ? "Can't delete self" : "Delete"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )
      },
    },
  ]
}
