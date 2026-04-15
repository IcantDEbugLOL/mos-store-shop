"use client";

import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { UserType } from "@/types/user";
import { AuthButton, SignoutButton, UserAvatar } from "./user-comp";
import { MobileNavLinks } from "./navlinks";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

interface MobileMenuProps {
  user: UserType | null;
}

const MobileMenu = ({ user }: MobileMenuProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu size={24} />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col w-full md-max-w-sm">
        <SheetHeader>
          <SheetTitle className="text-primary text-xl">
            {user ? "โปรไฟล์ของคุณ" : "ยินดีต้อนรับ"}
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 flex flex-col gap-4">
          {/* User Profile && Auth Button */}
          {user ? <UserAvatar user={user} /> : <AuthButton />}

          <Separator />

          <div className="px-4">
            <ScrollArea className="flex-1 w-full">
              {/* Nav Link */}
              <MobileNavLinks />

              {/* Go to Admin Page Button */}
              {user && user.role === "Admin" && (
                <div className="mt-3">
                  <Separator className="mb-3" />
                  <Button
                    variant="secondary"
                    size={"lg"}
                    asChild
                    className="w-full"
                  >
                    <Link href={"/admin"}>เข้าหน้า Admin</Link>
                  </Button>
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
        {user && (
          <SheetFooter>
            <SignoutButton isMobile />
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default MobileMenu;
