export type InvoiceStatus = "paid" | "pending" | "overdue";

export type Invoice = {
  id: number;
  customer: string;
  date: string;
  amount: number;
  status: InvoiceStatus;
};
