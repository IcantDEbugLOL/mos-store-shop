import Link from "next/link";

interface AuthFooterProps {
  type: "signup" | "signin";
}

const authTextMap = {
  signup: {
    footerText: "มีบัญชีอยู่แล้วใช่ไหม?",
    linkText: "เข้าสู่ระบบ",
    linkHref: "/auth/signin",
  },
  signin: {
    footerText: "ยังไม่มีบัญชีใช่ไหม?",
    linkText: "สร้างบัญชี",
    linkHref: "/auth/signup",
  },
};

const AuthFooter = ({ type }: AuthFooterProps) => {
  const { footerText, linkText, linkHref } = authTextMap[type];
  return (
    <div className="flex items-center justify-between w-full">
      <p className="text-accent-foreground">
        {footerText}{" "}
        <Link href={linkHref} className="text-primary">
          {linkText}
        </Link>
      </p>

      {type === "signin" && (
        <Link href={'/auth/forgot-password'} className="text-sm text-muted-foreground hover:text-primary hover:underline">ลืมรหัสผ่าน</Link>
      )}
    </div>
  );
};

export default AuthFooter;