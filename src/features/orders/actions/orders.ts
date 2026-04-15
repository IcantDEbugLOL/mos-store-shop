"use server";

import { redirect } from "next/navigation";
import {
  cancelOrderStatus,
  createOrder,
  updateOrderStatus,
  uploadPaymentSlip,
} from "../db/orders";
import { InitialFormState } from "@/types/action";

export const checkoutAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const data = {
    address: formData.get("address") as string,
    phone: formData.get("phone") as string,
    note: formData.get("note") as string,
    useProfileData: formData.get("use-profile-data") as string,
  };

  const result = await createOrder(data);

  if (result && result.message && !result.orderId) {
    return {
      success: false,
      message: result.message,
      errors: result.error || {},
    };
  }

  redirect(`/my-orders/${result.orderId}`);
};

export const updatePaymentAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const orderId = formData.get("order-id") as string;
  const paymentImage = formData.get("payment-proof") as File;

  const result = await uploadPaymentSlip(orderId, paymentImage);

  return result && result.message
    ? {
        success: false,
        message: result.message,
      }
    : {
        success: true,
        message: "อัพโหลดหลักฐานชําระเงินสำเร็จ",
      };
};

export const cancelOrderAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const orderId = formData.get("order-id") as string;

  const result = await cancelOrderStatus(orderId);

  return result && result.message
    ? {
        success: false,
        message: result.message,
      }
    : {
        success: true,
        message: "ยกเลิกคําสั่งซื้อสําเร็จ",
      };
};

export const updateOrderStatusAction = async (formData: FormData) => {
  const data = {
    orderId: formData.get("order-id") as string,
    status: formData.get("status") as string,
    trackingNumber: formData.get("tracking-number") as string,
  };

  const result = await updateOrderStatus(data);

  return result && result.message
    ? {
        success: false,
        message: result.message,
      }
    : {
        success: true,
        message: "อัพเดทสถานะคําสั่งซื้อสําเร็จ",
      };
};
