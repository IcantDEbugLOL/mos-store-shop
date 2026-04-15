import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/formatPrice";
import { CartType } from "@/types/cart";
import Image from "next/image";

interface CheckoutSummaryProps {
  cart: CartType;
}

const CheckoutSummary = ({ cart }: CheckoutSummaryProps) => {

  const shippingFee = 50; // ค่าจัดส่งคงที่

  const totalAmount = cart.CartTotal + shippingFee;

  return (
    <Card>
      <CardHeader>
        <CardTitle>สรุปรายการสั่งซื้อ</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {cart.items.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="relative size-12 border rounded-md overflow-md overflow-hidden">
                <Image
                  src={
                    item.product.mainImage?.url ||
                    "/images/no-product-image.webp"
                  }
                  alt={item.product.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 text-sm">
                <div className="font-medium line-clamp-1">
                  {item.product.title}
                </div>
                <div className="text-muted-foreground">
                  {item.count} X {formatPrice(item.product.price)}
                </div>
              </div>

                <div className="font-medium">{formatPrice(item.price)}</div>
            </div>
          ))}
        </div>

        <Separator/>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
                <span>ยอดรวมสินค้า</span>
                <span>{formatPrice(cart.CartTotal)}</span>
            </div>
          </div>
        <Separator/>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span>ค่าจัดส่ง</span>
            <span>{formatPrice(shippingFee)}</span>
          </div>
        </div>

        <Separator/>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between font-semibold">
            <span>ยอดชำระทั้งหมด</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CheckoutSummary;
