import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
} from "@/components/ui/table";
import { getStatusColor } from "@/lib/utils";
import { OrderType } from "@/types/order";
import { Eye } from "lucide-react";
import Link from "next/link";

interface AdminOrderListProps {
  orders: OrderType[];
}

const AdminOrderList = ({ orders }: AdminOrderListProps) => {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Order ID</TableHead>
            <TableHead className="w-[100px]">Customer</TableHead>
            <TableHead className="w-[100px]">Date</TableHead>
            <TableHead className="w-[100px]">Item</TableHead>
            <TableHead className="w-[100px]">Amount</TableHead>
            <TableHead className="w-[100px]">Status</TableHead>
            <TableHead className="w-[100px]">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {orders.length === 0 ? (
            <TableRow>
              <TableHead colSpan={7} className="text-center">
                No orders found
              </TableHead>
            </TableRow>
          ) : (
            orders.map((order, index) => (
              <TableRow key={index}>
                <TableHead className="w-[100px]">{order.orderNumber}</TableHead>
                <TableHead className="w-[100px]">
                  {order.customer.name || order.customer.email}
                </TableHead>
                <TableHead className="w-[100px]">
                  {order.createdAtFormatted}
                </TableHead>
                <TableHead className="w-[100px]">
                  {order.items.length}
                </TableHead>
                <TableHead className="w-[100px]">{order.totalAmount}</TableHead>
                <TableHead className="w-[100px]">
                  <Badge className={getStatusColor(order.status)}>
                    {order.status}
                  </Badge>
                </TableHead>
                <TableHead className="w-[100px] text-right">
                  <Button size={"sm"} variant={"outline"} asChild>
                    <Link href={`/admin/orders/${order.id}`}>
                      <Eye size={14} />
                      <span>View</span>
                    </Link>
                  </Button>
                </TableHead>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminOrderList;
