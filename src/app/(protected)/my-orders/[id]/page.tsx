import { Button } from "@/components/ui/button";
import { authCheck } from "@/features/auths/db/auths";
import OrderDetail from "@/features/orders/components/order-detail";
import { getOrderById } from "@/features/orders/db/orders";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

interface OrderDetailsPageProps {
  params: Promise<{ id: string }>;
}

const OrderDetailsPage = async ({ params }: OrderDetailsPageProps) => {
  const user = await authCheck();

  if (!user) {
    redirect("/");
  }

  const { id } = await params;
  const order = await getOrderById(id, user.id);

  if (!order) {
      redirect("/my-orders");
  }

   if (order.customerId !== user.id) {
     redirect("/my-orders");
   }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">รายละเอียดคำสั่งซื้อ</h1>

        <Button variant={'outline'} asChild>
          <Link href="/my-orders" className="text-sm">
            <ArrowLeft className="mr-2" size={16} />
            <span>กลับไปยังคำสั่งซื้อของฉัน</span>
          </Link>
        </Button>
      </div>

      <OrderDetail order={order} />
    </div>
  );
};

export default OrderDetailsPage;
