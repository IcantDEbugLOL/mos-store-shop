import { getUserIdtag } from "@/features/users/db/cache"
import { revalidateTag } from "next/cache"

export const getCartTag = (userId: string) => {
    return `cart:${userId}` as const
}

export const revalidateCartCache = (userId: string) => {
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getCartTag(userId))
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getUserIdtag(userId))
}