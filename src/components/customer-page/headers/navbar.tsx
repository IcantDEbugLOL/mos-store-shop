import { UserType } from "@/types/user";
import MobileMenu from "./mobile-menu";
import CartIcon from "./cart-icon";
import OrderIcon from "./order-icon";
import { DeskTopNavLink } from "./navlinks";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import DesktopUserMenu from "./desktop-user-menu";
import { getCartItemCount } from "@/features/carts/db/carts";

interface NavbarProps {
  user: UserType | null;
}

const Navbar = async ({ user }: NavbarProps) => {
  // const itemCount = user ? await getCartItemCount(user?.id) : 0;
  const itemCount = user ? await getCartItemCount(user?.id) : 0;

  return (
    <nav className="flex items-center gap-2">
      {/* 🟢 แก้ไขตรงนี้: ห่อด้วย div เพื่อจองพื้นที่ไว้ โครงสร้างจะได้ไม่ขยับ */}
      <div className="flex items-center gap-3">
        {user && (
          <>
            <OrderIcon />
            <CartIcon itemCount={itemCount} />
          </>
        )}
      </div>

      {/* Mobile Navigations */}
      <MobileMenu user={user} />

      {/* Desktop Navigations */}
      <div className="hidden md:flex md:items-center gap-2">
        <DeskTopNavLink />
        {user ? (
          <DesktopUserMenu user={user} itemCount={itemCount} />
        ) : (
          <div>
            <Button size={"sm"} asChild>
              <Link href={"/auth/signin"}>เข้าสู่ระบบ</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
