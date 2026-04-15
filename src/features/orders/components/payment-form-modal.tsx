import { useState } from "react";

import InputForm from "@/components/shared/input-form";
import Modal from "@/components/shared/modals";
import Form from "next/form";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

import { updatePaymentAction } from "../actions/orders";
import { useForm } from "@/hooks/use-form";

interface PaymentFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
}

const PaymentFormModal = ({
  open,
  onOpenChange,
  orderId,
}: PaymentFormModalProps) => {
  const [preview, setPreview] = useState<string | null>(null);
  const { formAction, isPending } = useForm(updatePaymentAction);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("ขนาดไฟล์ต้องไม่เกิน 5MB");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="อัพโหลดหลักฐานการชำระเงิน"
      description=""
    >
      <Form action={formAction}>
        <input type="hidden" name="order-id" value={orderId} />

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <InputForm
              label="หลักฐานการชําระเงิน"
              id="payment-proof"
              type="file"
              accept="image/*"
              required
              onChange={(e) => handleFileChange(e)}
            />
          </div>

          <ScrollArea className="max-h-[400px] sm:max-h-[480px]">
            {preview && (
              <div className="relative w-full h-[400px] sm:h-[480px] rounded-md overflow-hidden">
                <Image
                  alt="Payment preview"
                  src={preview}
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </ScrollArea>

          <div className="flex justify-end space-x-2 pt-2">
            <Button
              variant={"outline"}
              type="button"
              onClick={() => {
                setPreview(null);
                onOpenChange(false);
              }}
              disabled={isPending}
            >
              ยกเลิก
            </Button>
            <Button type="submit" disabled={!preview || isPending}>
              <Upload size={16} />
              <span>{isPending ? "กําลังอัพโหลด..." : "อัพโหลด"}</span>
            </Button>
          </div>
        </div>
      </Form>
    </Modal>
  );
};

export default PaymentFormModal;
