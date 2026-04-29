import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ComponentPropRow } from "@/lib/component-types"

type PropsTableProps = {
  rows: ComponentPropRow[]
}

/** Key props documentation for the current component demo. */
export function PropsTable({ rows }: PropsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[18%]">Prop</TableHead>
            <TableHead className="w-[22%]">Type</TableHead>
            <TableHead className="w-[14%]">Default</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-mono text-xs">{row.name}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {row.type}
              </TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">
                {row.default ?? "—"}
              </TableCell>
              <TableCell className="text-sm">{row.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
