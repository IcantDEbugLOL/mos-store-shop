"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCcw,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProductType } from "@/types/products";
import DeleteProductModal from "./delete-product-modal";
import { useEffect, useState } from "react";
import RestoreProductModal from "./restore-product-modal";
import ProductDetailModal from "./product-detail-modal";
import { useSearchParams, useRouter } from "next/navigation";

interface ProductListProps {
  products: ProductType[];
  totalCount: number;
  page: number;
  limit: number;
}

const ProductList = ({
  products,
  totalCount,
  page,
  limit,
}: ProductListProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const totalPages = Math.ceil(totalCount / limit);

  const [activeTab, setActiveTab] = useState("all");
  const [fillteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");

  //Modal State
  const [isDeleteModal, setDeleteModal] = useState(false);
  const [isRestoreModal, setRestoreModal] = useState(false);
  const [isDetailModal, setDetailModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(
    null,
  );

  const handleDeleteClick = (product: ProductType) => {
    setSelectedProduct(product);
    setDeleteModal(true);
  };

  useEffect(() => {
    let result = [...products];
    if (activeTab === "active") {
      result = result.filter((product) => product.status === "Active");
    } else if (activeTab === "inactive") {
      result = result.filter((product) => product.status === "Inactive");
    } else if (activeTab === "low-stock") {
      result = result.filter(
        (p) => p.stock <= p.lowStock && p.status === "Active",
      );
    }

    if (searchTerm) {
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()),
      );
    }

    setFilteredProducts(result);
  }, [products, activeTab, searchTerm]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleRestoreClick = (product: ProductType) => {
    setSelectedProduct(product);
    setRestoreModal(true);
  };
  const handleDetailClick = (product: ProductType) => {
    setSelectedProduct(product);
    setDetailModal(true);
  };

  const handlePageChange = (newPage: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", newPage.toString());
    router.push(`/admin/products?${newParams.toString()}`);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg sm:text-xl">Product List</CardTitle>
            <Button asChild>
              <Link href={"/admin/products/new"}>
                <Plus size={16} />
                Add Product
              </Link>
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="grid grid-cols-4 mb-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="inactive">Inactive</TabsTrigger>
              <TabsTrigger value="low-stock">Low Stock</TabsTrigger>
            </TabsList>

            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-4">
              <div className="flex gap-2">
                <Badge variant={"outline"} className="sm:px-3 py-1">
                  <span className="font-semibold text-blue-600">Total</span>
                  {products.length}
                </Badge>
                <Badge variant={"outline"} className="sm:px-3 py-1">
                  <span className="font-semibold text-green-600">Active</span>
                  {
                    products.filter((product) => product.status === "Active")
                      .length
                  }
                </Badge>
                <Badge variant={"outline"} className="sm:px-3 py-1">
                  <span className="font-semibold text-gray-600">Inactive</span>
                  {
                    products.filter(
                      (products) => products.status === "Inactive",
                    ).length
                  }
                </Badge>
                <Badge variant={"outline"} className="sm:px-3 py-1">
                  <span className="font-semibold text-amber-600">
                    Low Stock
                  </span>
                  {
                    products.filter(
                      (p) => p.stock <= p.lowStock && p.status === "Active",
                    ).length
                  }
                </Badge>
              </div>
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-2 top-1/2 -translate-y-1/2"
                />
                <Input
                  className="pl-8"
                  placeholder="Search..."
                  onChange={(event) => handleSearch(event)}
                />
              </div>
            </div>
          </Tabs>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Image</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {fillteredProducts.length > 0 ? (
                fillteredProducts.map((product, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Image
                        alt={product.title}
                        src={
                          product.mainImage?.url ||
                          "/images/no-product-image.webp"
                        }
                        width={40}
                        height={40}
                        className="object-cover rounded-md"
                      />
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{product.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {product.sku || "No Sku"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{product.category.name}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        {product.price.toLocaleString()}
                      </div>
                      {product.basePrice !== product.price && (
                        <div className="text-xs line-through text-muted-foreground">
                          {product.basePrice.toLocaleString()}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div
                        className={cn("text-sm", {
                          "text-amber-500 font-medium":
                            product.stock < product.lowStock,
                        })}
                      >
                        {product.stock}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          product.status === "Active"
                            ? "default"
                            : "destructive"
                        }
                      >
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant={"ghost"}
                            size={"icon"}
                            className="size-8"
                          >
                            <MoreVertical size={16} />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleDetailClick(product)}
                          >
                            <Eye size={16} />
                            <span>View</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/products/edit/${product.id}`}>
                              <Pencil size={16} />
                              <span>Edit</span>
                            </Link>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          {product.status === "Active" ? (
                            <DropdownMenuItem
                              onClick={() => handleDeleteClick(product)}
                            >
                              <Trash2 size={16} className="text-destructive" />
                              <span className="text-destructive">Delete</span>
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() => handleRestoreClick(product)}
                            >
                              <RefreshCcw
                                size={16}
                                className="text-green-600"
                              />
                              <span className="text-green-600">Restore</span>
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>

          <div className="flex justify-between items-center mt-4">
            <Button
              disabled={page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Previous
            </Button>
            <span>Page {page} of {totalPages}</span>
            <Button disabled={page >= totalPages} onClick={() => handlePageChange(page + 1)}>Next</Button>
          </div>
        </CardContent>
      </Card>

      <DeleteProductModal
        open={isDeleteModal}
        onOpenChange={setDeleteModal}
        product={selectedProduct}
      />

      <RestoreProductModal
        open={isRestoreModal}
        onOpenChange={setRestoreModal}
        product={selectedProduct}
      />

      <ProductDetailModal
        open={isDetailModal}
        onOpenChange={setDetailModal}
        product={selectedProduct}
      />
    </>
  );
};

export default ProductList;
