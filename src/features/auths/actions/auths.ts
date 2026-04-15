"use server";

import { InitialFormState } from "@/types/action";
import {
  signin,
  signup,
  signout,
  sendResetPasswordEmail,
  resetPassword,
} from "../db/auths";

export const authAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const rowData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirmPassword") as string,
  };

  const result = rowData.confirmPassword
    ? await signup(rowData)
    : await signin(rowData);

  return result && result.message
    ? { success: false, message: result.message, errors: result.error }
    : {
        success: true,
        message: rowData.confirmPassword
          ? "สมัครสมาชิกสำเร็จ"
          : "เข้าสู่ระบบสำเร็จ",
      };
};

export const signoutAction = async () => {
  const result = await signout();
  return result && result.message
    ? { success: false, message: result.message }
    : { success: true, message: "ออกจากระบบสำเร็จ" };
};

export const forgotPasswordAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const email = formData.get("email") as string;
  const result = await sendResetPasswordEmail(email);

  return result && result.message
    ? { success: false, message: result.message }
    : { success: true, message: "ส่งอีเมลสําหรับรีเซ็ตรหัสผ่านสําเร็จ" };
};

export const resetPasswordAction = async (
  _prevState: InitialFormState,
  formData: FormData,
) => {
  const data = {
    token: formData.get("token") as string,
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirm-password") as string,
  };

  const result = await resetPassword(data);

  return result && result.message
    ? { success: false, message: result.message }
    : { success: true, message: "รีเซ็ตรหัสผ่านสําเร็จ" };
};
