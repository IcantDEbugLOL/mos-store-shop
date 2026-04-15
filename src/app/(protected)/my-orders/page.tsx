import { authCheck } from "@/features/auths/db/auths";
import { getOrdersByUserId } from "@/features/orders/db/orders";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";

const MyOrdersPage = async () => {
  const user = await authCheck();

  if (!user) {
    redirect("/");
  }

  const orders = await getOrdersByUserId(user.id);

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold mb-6">
        คำสั่งซื้อของฉัน
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-lg font-semibold">
            ยังไม่มีคำสั่งซื้อ
          </h2>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/my-orders/${order.id}`}
            >
              <div className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">
                      Order #{order.orderNumber}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <Button variant="outline">
                    ดูรายละเอียด
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;