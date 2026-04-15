import Link from "next/link";
import { Package } from "lucide-react";

const OrderIcon = () => {
  return (
    <Link href="/my-orders" className="md:hidden relative">
      <Package size={20} />
    </Link>
  );
};

export default OrderIcon;