"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoryType } from "@/types/category";
import {
  MoreVertical,
  Pencil,
  RefreshCcw,
  Search,
  Trash,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@radix-ui/react-dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import EditCategoryModal from "./edit-category-modal";
import { useEffect, useState } from "react";
import DeleteCategoryModal from "./delete-category-modals";
import RestoreCategoryModal from "./restore-category";
interface CategoryListProps {
  categories: CategoryType[];
}

const CategoryLists = ({ categories }: CategoryListProps) => {
  const [isDeleteModal, setDeleteModal] = useState(false);
  const [isRestoreModal, setRestoreModal] = useState(false);
  const [isEditModal, setEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(
    null
  );

  const [activeTab, setActiveTab] = useState("all");

  const [filteredCategories, setFilteredCategories] =
    useState<CategoryType[]>(categories);

  const [serachTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let result = [...categories];

    if (activeTab === "Active") {
      result = result.filter((category) => category.status === "Active");
    } else if (activeTab === "inactive") {
      result = result.filter((category) => category.status === "Inactive");
    }

    if (serachTerm) {
      result = result.filter((category) =>
        category.name.toLowerCase().includes(serachTerm.toLowerCase())
      );
    }

    setFilteredCategories(result);
  }, [categories, activeTab, serachTerm]);

  const handleEditClick = (categories: CategoryType) => {
    setSelectedCategory(categories);
    setEditModal(!isEditModal);
  };

  const handleDeleteClick = (categories: CategoryType) => {
    setSelectedCategory(categories);
    setDeleteModal(true);
  };

  const handleRestoreClick = (categories: CategoryType) => {
    setSelectedCategory(categories);
    setRestoreModal(true);
  };

  const handleTabActive = (value: string) => {
    setActiveTab(value);
  };

  const handleSearchTerm = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg sm:text-xl">
            <h1 className="text-2xl font-bold">Categories</h1>
          </CardTitle>
          <Tabs value={activeTab} onValueChange={handleTabActive}>
            <TabsList className="grid grid-cols-3 mb-4">
              <TabsTrigger value="all">All Category</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="inactive">Inactive</TabsTrigger>
            </TabsList>

            <div className="relative">
              <Search
                size={"16"}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                value={serachTerm}
                onChange={handleSearchTerm}
                placeholder="Search..."
                className="pl-8"
              />
            </div>
          </Tabs>
        </CardHeader>

        <CardContent>
          <div className="border rounded-md overflow-hidden">
            <div className="grid grid-cols-12 bg-muted py-3 px-4 sm:px-4 text-xs sm:text-sm font-medium">
              <div className="col-span-1 hidden sm:block">No.</div>
              <div className="col-span-6 sm:col-span-5 truncate">
                Category name
              </div>
              <div className="col-span-2 text-center hidden sm:block">
                Products
              </div>
              <div className="col-span-3 sm:col-span-2 text-center">Status</div>
              <div className="col-span-3 sm:col-span-2 text-right">Actions</div>
            </div>
          </div>
          <ScrollArea className="h-80">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((category, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 py-3 px-2 sm:px-4 border-t items-center hover:bg-gray-50 transition-colors duration-100 text-sm"
                >
                  <div className="col-span-1 hidden sm:block">{index + 1}</div>
                  <div className="col-span-6 sm:col-span-5 truncate">
                    {category.name}
                  </div>
                  <div className="col-span-2 text-center hidden sm:block">
                    0
                  </div>
                  <div className="col-span-3 sm:col-span-2 text-center">
                    {category.status === "Active" ? (
                      <Badge className="bg-green-500">Active</Badge>
                    ) : (
                      <Badge className="bg-red-500">Inactive</Badge>
                    )}
                  </div>
                  <div className="col-span-3 sm:col-span-2 text-right">
                    {/* Mobile action button */}
                    <div className="flex justify-end gap-1 md:hidden">
                      <Button
                        variant={"ghost"}
                        size={"icon"}
                        onClick={() => handleEditClick(category)}
                      >
                        <Pencil size={14} />
                      </Button>
                      {category.status === "Active" ? (
                        <Button
                          variant={"ghost"}
                          size={"icon"}
                          onClick={() => handleDeleteClick(category)}
                        >
                          <Trash size={14} />
                        </Button>
                      ) : (
                        <Button
                          variant={"ghost"}
                          size={"icon"}
                          onClick={() => handleRestoreClick(category)}
                        >
                          <RefreshCcw size={14} />
                        </Button>
                      )}
                    </div>

                    {/* Desktop action button */}
                    <div className="hidden md:block">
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
                        <DropdownMenuContent>
                          <DropdownMenuItem
                            className="flex items-center cursor-pointer"
                            onClick={() => handleEditClick(category)}
                          >
                            <Pencil size={14} className="mr-2" />
                            <span>Edit</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {category.status === "Active" ? (
                            <DropdownMenuItem
                              className="flex items-center cursor-pointer"
                              onClick={() => handleDeleteClick(category)}
                            >
                              <Trash2 size={14} className="mr-2" />
                              <span className="text-destructive">Delete</span>
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              className="flex items-center cursor-pointer"
                              onClick={() => handleRestoreClick(category)}
                            >
                              <RefreshCcw size={14} className="mr-2" />
                              <span>Restore</span>
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                No Categories Found
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      <EditCategoryModal
        open={isEditModal}
        onOpenChange={setEditModal}
        category={selectedCategory}
      />
      <DeleteCategoryModal
        open={isDeleteModal}
        onOpenChange={setDeleteModal}
        category={selectedCategory}
      />

      <RestoreCategoryModal
        open={isRestoreModal}
        onOpenChange={setRestoreModal}
        category={selectedCategory}
      />
    </>
  );
};

export default CategoryLists;
