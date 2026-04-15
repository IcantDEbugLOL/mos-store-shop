import { UserType } from "@/types/user";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SignoutButton, UserAvatarSmall } from "./user-comp";
import { UserDropDownAvatar } from "./user-comp";

interface DesktopUserMenuProps {
  user: UserType;
  itemCount: number;
}

const DesktopUserMenu = ({ user, itemCount }: DesktopUserMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="size-8 rounded-full" variant={"ghost"} size={"icon"}>
          <UserAvatarSmall user={user} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={4} className="w-56">
        <DropdownMenuLabel className="flex flex-col items-center gap-2">
          <UserDropDownAvatar user={user} />
          <span>สวัสดี, {user.name || user.email}</span>
        </DropdownMenuLabel>

        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/cart">
            {/* ครอบทุกอย่างด้วย div หรือ span เพื่อความแน่นอนในการ Render */}
            <div className="flex w-full items-center justify-between">
              <span>ตะกร้าของฉัน</span>
              {/* เช็คให้แน่ใจว่า itemCount มีค่าแน่นอนก่อนแสดง Badge */}
              {itemCount !== undefined && (
                <Badge variant="destructive" className="ml-auto">
                  {itemCount > 99 ? "99+" : itemCount}
                </Badge>
              )}
            </div>
          </Link>
        </DropdownMenuItem>

        {/* My Orders */}
        <DropdownMenuItem asChild className="cursor-pointer">
          <Link href="/my-orders">คําสั่งซื้อของฉัน</Link>
        </DropdownMenuItem>

        {user.role === "Admin" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link href="/admin">หลังบ้าน</Link>
            </DropdownMenuItem>
          </>
        )}

        <DropdownMenuSeparator />

        <div>
          <SignoutButton />
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DesktopUserMenu;
