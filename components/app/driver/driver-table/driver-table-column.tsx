import { ColumnDef } from "@tanstack/react-table"
import { PersonCell } from "@/components/app/common/person-cell"
import { StatusBadge } from "@/components/app/common/status-badge"
import { Button } from "@/components/ui/button"
import { IconDotsVertical } from "@tabler/icons-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { Eye } from "lucide-react"
import { ListDriverDTO } from "@/actions/drivers/listDrivers"
import { formatDistanceToNow } from "date-fns"

function DriverActions({ driver }: { driver: ListDriverDTO }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex size-8 text-muted-foreground data-[state=open]:bg-muted"
          size="icon"
        >
          <IconDotsVertical />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-32">
        <DropdownMenuItem asChild>
          <Link href={`/driver/${driver.identifier}`}>
            <Eye /> View
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const driverColumns: ColumnDef<ListDriverDTO>[] = [
  {
    accessorKey: "Driver",
    header: "Driver",
    cell: ({ row }) => (
      <PersonCell
        name={`${row.original.firstName} ${row.original.lastName}`}
        detail={row.original.email}
      />
    ),
  },
  {
    accessorKey: "Mobile Number",
    header: "Mobile number",
    cell: ({ row }) => <span>{row.original.mobileNumber}</span>,
  },
  {
    accessorKey: "Last Logged In At",
    header: "Last seen",
    cell: ({ row }) => (
      <span>
        {row.original.lastLoggedInAt
          ? formatDistanceToNow(new Date(row.original.lastLoggedInAt), {
              addSuffix: true,
            })
          : "Never"}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status

      return (
        <StatusBadge
          status={status}
          label={status === "pending" ? "Pending approval" : undefined}
        />
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => <DriverActions driver={row.original} />,
  },
]
