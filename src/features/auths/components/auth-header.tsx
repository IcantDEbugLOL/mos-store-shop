import {
  Card,
  CardTitle,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

interface AuthHeaderProps {
  type: "signup" | "signin" | "forgot-password" | "reset-password";
  children: React.ReactNode;
}

const AuthHeader = ({ type, children }: AuthHeaderProps) => {

  let title = "";
  let desc = "";

  switch (type) {
    case "signup":
      title = "สมัครสมาชิก";
      desc = "สมัครสมาชิกเพื่อเข้าสู่ระบบ";
      break;
    case "signin":
      title = "เข้าสู่ระบบ";
      desc = "เข้าสู่ระบบเพื่อใช้งานระบบ";
      break;
    case "forgot-password":
      title = "ลืมรหัสผ่าน";
      desc = "ลืมรหัสผ่านเพื่อใช้งานระบบ";
      break;
    case "reset-password":
      title = "เปลี่ยนรหัสผ่าน";
      desc = "เปลี่ยนรหัสผ่านไหม่";
      break;
  }

  return (
    <div className='px-4 md:px-0'>
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-primary text-center">{title}</CardTitle>
          <CardDescription className="text-center">{desc}</CardDescription>
        </CardHeader>
        {children}
      </Card>
    </div>
  );
};

export default AuthHeader;
