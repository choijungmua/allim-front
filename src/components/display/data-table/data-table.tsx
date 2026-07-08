import { ReactNode } from "react";
import { cn } from "@/libs";
import { CustomScrollArea } from "@/components/display/custom-scrollbar";
import { DataTableColumn, DataTableProps } from "./type";
import { DATA_TABLE_STYLES } from "./variable";

const renderCell = <TData extends object>(
  row: TData,
  column: DataTableColumn<TData>,
  rowIndex: number
): ReactNode => {
  if (typeof column.accessor === "function") return column.accessor(row, rowIndex);
  return row[column.accessor] as ReactNode;
};

export function DataTable<TData extends object>({
  columns,
  data,
  emptyText = "No data",
  getRowId,
  className,
  ...props
}: DataTableProps<TData>) {
  return (
    <div data-slot="data-table" className={cn(DATA_TABLE_STYLES.root, className)} {...props}>
      <CustomScrollArea
        orientation="horizontal"
        viewportClassName="w-full"
        contentClassName={DATA_TABLE_STYLES.scrollContent}
      >
        <table data-slot="data-table-table" className={DATA_TABLE_STYLES.table}>
          <thead data-slot="data-table-head" className={DATA_TABLE_STYLES.head}>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  data-slot="data-table-header-cell"
                  className={cn(DATA_TABLE_STYLES.headerCell, column.className)}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody data-slot="data-table-body">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className={DATA_TABLE_STYLES.empty}>
                  {emptyText}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={getRowId?.(row, rowIndex) ?? String(rowIndex)}
                  data-slot="data-table-row"
                  className={DATA_TABLE_STYLES.row}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      data-slot="data-table-cell"
                      className={cn(DATA_TABLE_STYLES.cell, column.cellClassName)}
                    >
                      {renderCell(row, column, rowIndex)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </CustomScrollArea>
    </div>
  );
}
