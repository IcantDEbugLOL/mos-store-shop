import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Sparkle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted-foreground via-muted to-primary/80 opacity-15" />
      <div className="container mx-auto relative px-4 py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/*Left Content*/}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-primary/60">
              <Sparkle size={14} />
              <span>ยินดีต้อนรับเว็บไซต์ MT STORE</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold">
              สินค้าคุณภาพดี
              <span className="block mt-2 bg-gradient-to-r from-primary tp-primary/70 bg-clip-text text-transparent">
                ราคาคุ้มค่า
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              พร้อมบริการจัดส่งเร็วและราคาที่คุ้มค่า
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button className="group shadow-lg shadow-primary/20" asChild>
                <Link href="/products">
                  <ShoppingBag size={20} />
                  <span>ช็อปเลย</span>
                  <ArrowRight
                    size={16}
                    className="opacity-70 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Button>
            </div>
          </div>
          {/* Right Content */}
          <div className="hidden md:block relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-[400px] lg:size-[500px] rounded-full bg-primary/10" />
              <div className="absolute size-[320px] lg:size-[400px] rounded-full border-2 borderprimary/20" />
            </div>

            <div className="relative z-10 flex items-center">
              <div className="relative size-[400px]">
                <Image
                  alt="Tech Gadgets"
                  src="/Images/Banner.webp"
                  fill
                  className="object-cover rounded-lg scale-110 hover:scale-105 hover:shadow-md hover:shadow-primary transition-all duration-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
