"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ImagePlus, Plus, Star, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ProductImage } from "@prisma/client";

interface ProductImageUploadProps {
  onImageChange: (
    images: File[],
    mainIndex: number,
    deletedIds?: string[]
  ) => void;
  existingImages?: ProductImage[];
}

const ProductImageUpload = ({
  onImageChange,
  existingImages = [],
}: ProductImageUploadProps) => {
  const fileinputRef = useRef<HTMLInputElement>(null);

  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [deleteImageIds, setDeleteImageIds] = useState<string[]>([]);
  const [existingImagesState, setExistingImagesState] =
    useState(existingImages);
  const [initialMainImageSet, setInitialMainImageSet] = useState(false);

  const notifyToParent = useCallback(() => {
    onImageChange(selectedFiles, mainImageIndex, deleteImageIds);
  }, [selectedFiles, mainImageIndex, deleteImageIds, onImageChange]);

  useEffect(() => {
    if (existingImagesState.length > 0 && !initialMainImageSet) {
      // หา index รู)ภาพหลัก
      const mainIndex = existingImagesState.findIndex((image) => image.isMain);

      if (mainIndex >= 0) {
        setMainImageIndex(mainIndex);
        setInitialMainImageSet(true);
      }
    }

    notifyToParent();
  }, [existingImagesState, notifyToParent, initialMainImageSet]);

  const triggerFileInput = () => {
    if (fileinputRef.current) {
      fileinputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);

    if (files.length === 0) return;

    //Filter only image files
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));

    if (imageFiles.length === 0) return;

    //Preview Url
    const newPreviewUrls = imageFiles.map((file) => URL.createObjectURL(file));

    setPreviewUrls((prev) => [...prev, ...newPreviewUrls]);
    setSelectedFiles((prev) => [...prev, ...imageFiles]);

    if (
      newPreviewUrls.length === 0 &&
      selectedFiles.length === 0 &&
      imageFiles.length > 0
    ) {
      setMainImageIndex(0);
    }

    // reset input
    if (fileinputRef.current) {
      fileinputRef.current.value = "";
    }
  };

  // const handleSetMain = (index: number, isExisting = false) => {
  //   if (isExisting) {
  //     setMainImageIndex(index);
  //   } else {
  //     setMainImageIndex(existingImages.length + index);
  //   }
  // };

  // const handleRemoveImage = (index: number, isExisting = false) => {
  //   if (isExisting) {
  //     const imageToRemove = existingImagesState[index];
  //     setDeleteImageIds((prev) => [...prev, imageToRemove.id]);
  //     setExistingImagesState(existingImagesState.filter((_, i) => i !== index));
  //   }

  //   if (mainImageIndex === index) {
  //     if (existingImagesState.length > 0) {
  //       setMainImageIndex(0);
  //     } else if (selectedFiles.length > 0) {
  //       setMainImageIndex(0);
  //     } else {
  //       setMainImageIndex(-1);
  //     }
  //   } else if (mainImageIndex > index) {
  //     setMainImageIndex((prev) => prev - 1);
  //   } else {
  //     URL.revokeObjectURL(previewUrls[index]);

  //     setPreviewUrls(previewUrls.filter((_, i) => i !== index));
  //     setSelectedFiles(selectedFiles.filter((_, i) => i !== index));

  //     const actualRemoveIndex = existingImagesState.length + index;
  //     if (mainImageIndex === actualRemoveIndex) {
  //       if (existingImagesState.length > 0) {
  //         setMainImageIndex(0);
  //       } else if (previewUrls.length > 0) {
  //         setMainImageIndex(0);
  //       } else {
  //         setMainImageIndex(-1);
  //       }
  //     } else if (mainImageIndex > actualRemoveIndex) {
  //       setMainImageIndex((prev) => prev - 1);
  //     }
  //   }
  // };

  const handleSetMain = (index: number, isExisting = false) => {
    const actualIndex = isExisting ? index : existingImagesState.length + index;
    setMainImageIndex(actualIndex);
  };

  const handleRemoveImage = (index: number, isExisting = false) => {
    const actualRemoveIndex = isExisting
      ? index
      : existingImagesState.length + index;

    // ลบรูปเก่า
    if (isExisting) {
      const imageToRemove = existingImagesState[index];
      setDeleteImageIds((prev) => [...prev, imageToRemove.id]);
      setExistingImagesState((prev) => prev.filter((_, i) => i !== index));
    } else {
      // ลบรูปใหม่
      URL.revokeObjectURL(previewUrls[index]);
      setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
      setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
    }

    // จัดการ mainImageIndex หลังลบ
    const totalImagesLeft =
      existingImagesState.length + previewUrls.length - (isExisting ? 0 : 1); // ถ้าลบรูปใหม่ ต้องลบออกจาก count

    if (mainImageIndex === actualRemoveIndex) {
      setMainImageIndex(totalImagesLeft > 0 ? 0 : -1);
    } else if (mainImageIndex > actualRemoveIndex) {
      setMainImageIndex((prev) => prev - 1);
    }
  };
  
  const isMainImage = (index: number, isExisting: boolean) => {
    const actualIndex = isExisting ? index : existingImagesState.length + index;
    return mainImageIndex === actualIndex;
  };

  return (
    <div>
      <Label className="mb-2">
        Product Images <span className="text-red-500">*</span>
      </Label>

      {/* // Perview image area */}
      {(existingImagesState.length > 0 || previewUrls.length > 0) && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-4">
          {/* Existing Image */}
          {existingImagesState.map((image, index) => (
            <div
              key={`existing-${index + 1}`}
              className={cn(
                "relative aspect-square group border rounded-md overflow-hidden",
                {
                  "ring-2 ring-primary": isMainImage(index, true),
                }
              )}
            >
              <Image
                alt={`Product Preview ${index + 1}`}
                src={image.url}
                fill
                className="object-cover"
              />
              {/* Main Image Badge */}
              {isMainImage(index, true) && (
                <Badge className="absolute top-1 left-2">Main</Badge>
              )}

              {/* Image Controll Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-1 right-1 flex items-center gap-1">
                  <Button
                    type="button"
                    variant={"secondary"}
                    className="size-6 sm:size-8 rounded-full"
                    onClick={() => handleSetMain(index, true)}
                  >
                    <Star
                      size={16}
                      className={cn({
                        "fill-yellow-400 text-yellow-400": isMainImage(
                          index,
                          true
                        ),
                      })}
                    />
                  </Button>
                  <Button
                    type="button"
                    variant={"destructive"}
                    className="size-6 sm:size-8 rounded-full"
                    onClick={() => handleRemoveImage(index, true)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {previewUrls.map((url, index) => (
            <div
              key={`new-${index}`}
              className={cn(
                "relative aspect-square group border rounded-md overflow-hidden",
                {
                  "ring-2 ring-primary": isMainImage(index, false),
                }
              )}
            >
              <Image
                alt={`Product Preview ${index + 1}`}
                src={url}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
              />
              {/* Main Image Badge */}
              {isMainImage(index, false) && (
                <Badge className="absolute top-1 left-2">Main</Badge>
              )}

              {/* Image Controll Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-1 right-1 flex items-center gap-1">
                  <Button
                    type="button"
                    variant={"secondary"}
                    className="size-6 sm:size-8 rounded-full"
                    onClick={() => handleSetMain(index)}
                  >
                    <Star
                      size={16}
                      className={cn({
                        "fill-yellow-400 text-yellow-400": isMainImage(
                          index,
                          false
                        ),
                      })}
                    />
                  </Button>
                  <Button
                    type="button"
                    variant={"destructive"}
                    className="size-6 sm:size-8 rounded-full"
                    onClick={() => handleRemoveImage(index)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Add More   Button */}
          <div
            onClick={triggerFileInput}
            className="aspect-square border rounded-md flex items-center justify-center cursor-pointer hover:bg-muted transition-colors"
          >
            <div className="flex flex-col items-center gap-1 text-muted-foreground">
              <Plus size={24} />
              <span className="text-xs">Add More</span>
            </div>
          </div>
        </div>
      )}

      {/* Uploads Image button */}
      {existingImagesState.length === 0 && previewUrls.length === 0 && (
        <div
          onClick={triggerFileInput}
          className="border rounded-md p-8 flex flex-col gap-2 items-center cursor-pointer hover:bg-muted transition-colors"
        >
          <ImagePlus size={40} />
          <Button type="button" variant={"secondary"} size={"sm"}>
            Browse Files
          </Button>
        </div>
      )}

      <input
        placeholder="Upload product images"
        ref={fileinputRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={(event) => handleFileChange(event)}
      />
    </div>
  );
};

export default ProductImageUpload;
