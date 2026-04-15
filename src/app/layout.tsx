import './globals.css'
import type { Metadata } from 'next'
import { Toaster } from '@/components/ui/sonner'
import { Kanit } from "next/font/google"

export const metadata: Metadata = {
    title: {
        default: "MT STORE",
        template: '%s | E-Commerce',
    },
    description: 'ร้านค้าไอทีออนไลน์ครบวงจร',
}

const kanit = Kanit({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
})
interface RootLayoutProps {
    children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
    return (
        <html lang="en">
            <body className={kanit.className}>
                {children}
                <Toaster/>
            </body>
        </html>
    )
}

export default RootLayout
