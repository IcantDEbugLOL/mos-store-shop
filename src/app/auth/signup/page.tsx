import AuthForm from "@/features/auths/components/auth-form"
import AuthHeader from "@/features/auths/components/auth-header"
import type { Metadata } from "next"

export const metadata : Metadata = {
    title:"สมัครสมาชิก"
}
const SignupPage = () => {
  const type = 'signup'
  return (
    <AuthHeader type={type}>
      <AuthForm type={type}/>
    </AuthHeader>
  )
}

export default SignupPage