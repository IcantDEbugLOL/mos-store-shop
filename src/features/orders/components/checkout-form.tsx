'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { UserType } from "@/types/user";
import Form from "next/form";
import InputForm from "@/components/shared/input-form";
import { Textarea } from "@/components/ui/textarea";
import SubmitBtn from "@/components/shared/submit-btn";
import { ShoppingBag } from "lucide-react";
import { checkoutAction } from "../actions/orders";
import { useForm } from "@/hooks/use-form";
import ErrorMessage from "@/components/shared/error-message";
interface CheckoutFormProps {
  user: UserType;
}

const CheckoutForm =  ({ user }: CheckoutFormProps) => {
  const hasUserData = !!(user.address && user.tel);

  const {errors, formAction, isPending, clearErrors} = useForm(checkoutAction)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">ข้อมูลการจัดส่ง</CardTitle>

        <Form action={formAction} onChange={clearErrors}>
          <CardContent className="flex flex-col gap-4">
            {hasUserData && (
              <div>
                <Switch
                  id="use-profile-data"
                  name="use-profile-data"
                  defaultChecked
                />

                <Label htmlFor="use-profile-data">ใช้ข้อมูลจากโปรไฟล์</Label>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <InputForm
                label="เบอร์โทรศัพท์"
                id="phone"
                placeholder="0812345678"
                defaultValue={user.tel || ""}
              />
              {/* Error message */}
              {errors.phone && (
                <ErrorMessage error={errors.phone[0]} />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="address">
                ที่อยู่จัดส่ง
                <span className="text-red-500">*</span>
              </Label>
              <Textarea
                id="address"
                name="address"
                defaultValue={user.address || ""}
                placeholder="กรุณาระบุที่อยู่จัดส่ง ตำบล อำเภอ จังหวัด รหัสไปรษณีย์"
                className="min-h-24"
              />
              {/* Error message */}
              {errors.address && (
                <ErrorMessage error={errors.address[0]} />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="note">หมายเหตุ</Label>
              <Textarea
                id="note"
                name="note"
                placeholder="กรุณาระบุหมายเหตุ (ถ้ามี)"
                className="min-h-20"
              />
              {/* Error message */}
              {errors.note && (
                <ErrorMessage error={errors.note[0]} />
              )}
            </div>

            <div className="pt-4">
              <SubmitBtn
                name="ดำเนินการสั่งซื้อ"
                icon={ShoppingBag}
                className="w-full"
                pending={isPending}
              />
            </div>

          </CardContent>
        </Form>
      </CardHeader>
    </Card>
  );
};

export default CheckoutForm;
