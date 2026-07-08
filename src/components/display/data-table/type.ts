import { ComponentProps, ReactNode } from "react";

export type DataTableColumn<TData extends object> = {
  key: string;
  header: ReactNode;
  accessor: keyof TData | ((row: TData, index: number) => ReactNode);
  className?: string;
  cellClassName?: string;
};

export interface DataTableProps<TData extends object>
  extends ComponentProps<"div"> {
  columns: DataTableColumn<TData>[];
  data: TData[];
  emptyText?: ReactNode;
  getRowId?: (row: TData, index: number) => string;
}
