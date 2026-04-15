import { getFeaturedProducts } from "@/features/products/db/products";
import AllProductCard from "../allproducts/all-products-card";
import { Sparkles } from "lucide-react";

const AllProductsPage = async () => {
  const products = await getFeaturedProducts();

  return (
    <section className="container mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-2 border border-primary/30 rounded-full text-sm">
            <Sparkles size={14} />
            <span>สินค้าทั้งหมด</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold">
            เลือกสินค้าที่คุณต้องการ
          </h1>

          <p className="text-muted-foreground text-sm mt-1">
            พบสินค้า {products.length} รายการ
          </p>
        </div>
      </div>

      {/* Product Grid */}
      {products.length > 0 ? (
        <div
          className="grid 
          grid-cols-2 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          xl:grid-cols-5 
          gap-4 md:gap-6"
        >
          {products.map((product) => (
            <AllProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-lg font-semibold">ไม่พบสินค้า</h2>
          <p className="text-muted-foreground text-sm mt-2">
            ยังไม่มีสินค้าในระบบ
          </p>
        </div>
      )}
    </section>
  );
};

export default AllProductsPage;
