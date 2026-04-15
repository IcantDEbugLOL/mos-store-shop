import { revalidateTag } from "next/cache"
import { getGlobalTag, getIdTag } from "@/lib/dataCache"

export const getOrderGlobalTag = () => {
    return getGlobalTag('orders')
}

export const getOrderIdTag = (orderId: string) => {
    return getIdTag('orders', orderId)
}

export const getUserOrdersTag = (userId: string) => {
    return `user:${userId}:orders` as const
}

export const revalidateOrderCache = (orderId: string, userId: string) => {
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getOrderGlobalTag());
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getOrderIdTag(orderId));
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getUserOrdersTag(userId));

}