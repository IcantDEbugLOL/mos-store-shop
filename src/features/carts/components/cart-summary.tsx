"use client";

import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/formatPrice";
import { CartType } from "@/types/cart";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { clearCartAction } from "../actions/carts";
import { toast } from "sonner";
import { useOptimistic, useTransition } from "react";

interface CartSummaryProps {
  cart: CartType;
}

const CartSummary = ({ cart }: CartSummaryProps) => {

  const ShippedFee = 50
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isPending, startTransition] = useTransition();
  const [optimisticCart, setOptimisticCart] = useOptimistic(
    cart,
    (state, action: "clear") => {
      if (action === "clear") {
        return {
          ...state,
          items: [],
          CartTotal: 0,
          itemCount: 0,
        };
      }
      return state;
    },
  );

  const haddleClearCart = async () => {
    startTransition(() => {
      setOptimisticCart("clear");
    });
    
    const result = await clearCartAction();

    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Card className="p-4">
      <h2 className="text-xl font-semibold mb-4">สรุปการสั่งซื้อ</h2>

      <div className="flex justify-between">
        <span>ยอดรวมย่อย</span>
        <span>{formatPrice(optimisticCart.CartTotal)}</span>
      </div>

      <div className="flex justify-between mt-2">
        <span>ค่าจัดส่ง</span>
        <span>{formatPrice(ShippedFee)}</span>
      </div>

      <Separator />
      <div className="flex justify-between mt-4 font-bold">
        <span>ทั้งหมด</span>
        <span>{formatPrice(optimisticCart.CartTotal + ShippedFee)}</span>
      </div>

      <div className="pt-4 space-y-2">
        <Button size={"lg"} className="w-full" asChild>
          <Link href="/checkout">
            <ShoppingBag size={16} />
            <span>เช็ตเอาท์</span>
          </Link>
        </Button>

        <Button
          variant={"outline"}
          className="w-full"
          disabled={optimisticCart.items.length === 0}
          onClick={haddleClearCart}
        >
          ล้างตะกร้า
        </Button>
      </div>
    </Card>
  );
};

export default CartSummary;
