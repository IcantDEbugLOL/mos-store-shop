import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface SidebarLinkProps {
  label: string;
  href: string;
  icon: React.ReactNode;
  isAchive: boolean;
  onCloase: () => void;
}

const SidebarLink = ({ label, href, icon, isAchive, onCloase }: SidebarLinkProps) => {
  return (
    <Button asChild variant={isAchive ? "secondary" : "ghost"} onClick={onCloase}>
      <Link
        href={href}
        className={cn(
          "w-full justify-start gap-3",
          isAchive ? "font-bold" : "text-muted-foreground hover:text-foreground"
        )}
      >
        {icon}
        <span>{label}</span>
      </Link>
    </Button>
  );
};

export default SidebarLink;
