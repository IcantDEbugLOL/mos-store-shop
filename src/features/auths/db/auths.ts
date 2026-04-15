import { signupSchema, signinSchema, resetPasswordSchema } from "../schemas/auths";
import { db } from "@/lib/db";
import { hash, genSalt, compare } from "bcrypt";
import { jwtVerify, SignJWT } from "jose";
import { cookies, headers } from "next/headers";
import { getUserById } from "@/features/users/db/users";
import { revalidateUserCache } from "@/features/users/db/cache";
import { Resend } from "resend";
import EmailTemplate from "../components/email-template";
import { JWTExpired } from "jose/errors";

interface SignupInput {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface SigninInput {
  email: string;
  password: string;
}

interface ResetPasswordInput {
  token: string;
  password: string;
  confirmPassword: string;
}

const generateJwtToken = async (userId: string, exp: string = "30d") => {
  const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);
  return await new SignJWT({
    id: userId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(secret);
};

const setCookieToken = async (token: string) => {
  const cookie = await cookies();
  cookie.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24,
  });
};

export const signup = async (input: SignupInput) => {
  try {
    const { success, data, error } = signupSchema.safeParse(input);

    if (!success) {
      return {
        message: "กรุณากรอกข้อมูลให้ถูกต้อง",
        error: error.flatten().fieldErrors,
      };
    }

    const user = await db.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (user) {
      return {
        message: "อีเมลนี้มีผู้ใช้งานแล้ว",
      };
    }

    const salt = await genSalt(10);
    const hashedPassword = await hash(data.password, salt);

    const newUser = await db.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    const token = await generateJwtToken(newUser.id);
    await setCookieToken(token);

    revalidateUserCache(newUser.id);
  } catch (error) {
    console.error("Error sign up user", error);
    return {
      message: "เกิดข้อผิดพลาดในการสมัครสมาชิก",
    };
  }
};

export const signin = async (input: SigninInput) => {
  try {
    const { success, data, error } = signinSchema.safeParse(input);

    if (!success) {
      return {
        message: "กรุณากรอกข้อมูลให้ถูกต้อง",
        error: error.flatten().fieldErrors,
      };
    }

    const user = await db.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (!user) {
      return {
        message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
      };
    }

    if (user.status !== "Active") {
      return {
        message: "บัญชีของคุณไม่พร้อมใช้งาน",
      };
    }

    const isValidPassword = await compare(data.password, user.password);

    if (!isValidPassword) {
      return {
        message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
      };
    }

    const token = await generateJwtToken(user.id);
    await setCookieToken(token);
  } catch (error) {
    console.error("Error signin user", error);
    return {
      message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ",
    };
  }
};

export const authCheck = async () => {
  const userId = (await headers()).get("x-user-id");
  return userId ? await getUserById(userId) : null;
};

export const signout = async () => {
  try {
    (await cookies()).delete("token");
  } catch (error) {
    console.error("Error sign out user", error);
    return {
      message: "เกิดข้อผิดพลาดในการออกจากระบบ",
    };
  }
};

export const sendResetPasswordEmail = async (email: string) => {
  const resend = new Resend(process.env.RESEND_API_KEY!);
  try {
    const user = await db.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return {
        message: "ไม่พบผู้ใช้งาน",
      };
    }

    const token = await generateJwtToken(user.id, "15m");
    const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/reset-password?token=${token}`;

    await resend.emails.send({
      from: "MT Store <onboarding@resend.dev>",
      to: email,
      subject: "รีเซ็ตรหัสผ่าน",
      react: EmailTemplate({ fname: user.name || user.email, resetLink }),
    });
  } catch (error) {
    console.error("Error sending reset password email", error);
    return {
      message: "เกิดข้อผิดพลาดในการส่งอีเมลรีเซ็ตรหัสผ่าน",
    };
  }
};

export const resetPassword = async (input: ResetPasswordInput) => {
  try {
    // 1. Validate ข้อมูลด้วย Zod Schema ก่อนเป็นอันดับแรก
    const validation = resetPasswordSchema.safeParse(input);
    
    if (!validation.success) {
      // คืนค่า Error Message ตัวแรกที่เจอจากการตรวจสอบ Schema
      return {
        message: validation.error.errors[0].message,
      };
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET_KEY);
    
    // ตรวจสอบความถูกต้องของ Token
    // หมายเหตุ: ใน ResetPasswordInput ควรมี field 'token' ด้วยตามที่ใช้งานด้านล่าง
    const { payload } = await jwtVerify(input.token, secret);

    // 2. ข้อมูลผ่านการ Validate แล้ว (ไม่ต้องเช็ค password !== confirmPassword ซ้ำเองแล้ว)
    const { password } = validation.data;

    // 3. Hash รหัสผ่านใหม่
    const salt = await genSalt(10);
    const hashedPassword = await hash(password, salt);

    // 4. Update ข้อมูลใน Database
    const updatedUser = await db.user.update({
      where: { id: payload.id as string },
      data: {
        password: hashedPassword,
      },
    });

    // 5. Clear Cache หรือทำกระบวนการอื่นๆ หลังอัปเดต
    revalidateUserCache(updatedUser.id);

    return {
      success: true,
      message: "เปลี่ยนรหัสผ่านสำเร็จแล้ว",
    };

  } catch (error) {
    console.error("Error reset password", error);

    if (error instanceof JWTExpired) {
      return {
        message: "คำขอของคุณหมดอายุแล้ว กรุณาเริ่มทำรายการใหม่",
      };
    }

    return {
      message: "เกิดข้อผิดพลาดในการรีเซ็ตรหัสผ่าน",
    };
  }
};
