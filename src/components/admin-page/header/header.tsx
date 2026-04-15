"use client";

import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useSidebar } from "@/providers/SidebarProvider";
import {
  DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AvatarImage } from "@/components/ui/avatar";
import { UserType } from "@/types/user";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useSignout } from "@/hooks/use-sign-out";

interface HeaderAdmin {
  user: UserType;
}
const HeaderAdmin = ({ user }: HeaderAdmin) => {
  const { toggleSidebar } = useSidebar();
  const { isPending, handleSignout } = useSignout();

  return (
    <header className="fixed top-0 inset-x-0 md:left-64 h-16 bg-card border-b z-19 transition-all duration-200">
      <div className="flex items-center h-full justify-between px-4">
        {/* Toggle Sidebar Button */}
        <Button
          variant={"ghost"}
          size={"icon"}
          className="md:hidden"
          onClick={toggleSidebar}
        >
          <Menu size={20} />
        </Button>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant={"ghost"} size={"icon"}>
              <Avatar>
                <AvatarImage
                  src={user.picture || undefined}
                  alt={user.name || "User"}
                />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  {user.name?.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleSignout}
              disabled={isPending}
              className="cursor-pointer text-red-500 hover:!text-red-400"
            >
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default HeaderAdmin;
