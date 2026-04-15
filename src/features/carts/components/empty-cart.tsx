import { Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const EmptyCart = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border-2 border-primary rounded-md">
      <div className="bg-muted p-6 rounded-full mb-6">
        <ShoppingBag size={64} />
      </div>

      <h2 className="text-xl font-semibold mb-2">ตะกร้าของฉันว่าง</h2>

      <p className="text-muted-foreground text-center max-w-md mb-6">
        ดูเหมือนว่าคุณยังไม่มีสินค้าในตะกร้า
        ลองไปเลือกซื้อสินค้าที่คุณชื่นชอบและเพิ่มลงในตะกร้าของคุณดูสิ!
      </p>

      <Button asChild>
        <Link href={"/products"}>
          <Search size={16} className="mr-2" />
          <span>ค้นหาสินค้า</span>
        </Link>
      </Button>
    </div>
  );
};

export default EmptyCart;
