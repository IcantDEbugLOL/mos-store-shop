import Modal from "@/components/shared/modals";
import SubmitBtn from "@/components/shared/submit-btn";
import { Button } from "@/components/ui/button";
import { Ban } from "lucide-react";
import Form from "next/form";
import { cancelOrderAction } from "../actions/orders";
import { useForm } from "@/hooks/use-form";

interface CancleOrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
}

const CancleOrderModal = ({
  open,
  onOpenChange,
  orderId,
}: CancleOrderModalProps) => {

  const { formAction, isPending } = useForm(cancelOrderAction);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="ยกเลิกคำสั่งซื้อ"
      description="คุณต้องการยกเลิกคำสั่งซื้อนี้หรือไม่?"
    >
      <Form action={formAction}>
        <input type="hidden" name="order-id" value={orderId} />

        <div className="flex justify-end space-x-2 pt-2">
          <Button
            variant={"outline"}
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            ยกเลิก
          </Button>

          <SubmitBtn
            name="ยกเลิกคำสั่งซื้อ"
            icon={Ban}
            className="bg-destructive hover:bg-destructive/80"
            pending={isPending}
          />
        </div>
      </Form>
    </Modal>
  );
};

export default CancleOrderModal;
