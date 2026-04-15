import Modal from "@/components/shared/modals";
import SubmitBtn from "@/components/shared/submit-btn";
import { Button } from "@/components/ui/button";
import { useForm } from "@/hooks/use-form";
import { CategoryType } from "@/types/category";
import { Trash2 } from "lucide-react";
import Form from "next/form";
import { restoreCategoryAction } from "../actions/categories";
import { useEffect } from "react";

interface RestoreCategoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: CategoryType | null;
}

const RestoreCategory = ({
  open,
  onOpenChange,
  category,
}: RestoreCategoryModalProps) => {

  const {state, formAction, isPending} = useForm(restoreCategoryAction);

  useEffect(() => {
    if(state.success) onOpenChange(false);
  },[state, onOpenChange]);

  return (
    <Modal
      open={open}
      title="Restore Category"
      description="Are you sure you want to this restore category?"
      onOpenChange={onOpenChange}
    >
      <Form action={formAction}>
        <input type="hidden" name="category-id" value={category?.id} />

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-6">
          <Button
            type="button"
            variant={"outline"}
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Cancle
          </Button>
          <SubmitBtn
            name={"Restore"}
            icon={Trash2}
            className="bg-green-500 hover:bg-green-500/90"
            pending={isPending}
          />
        </div>
      </Form>
    </Modal>
  );
};

export default RestoreCategory;
