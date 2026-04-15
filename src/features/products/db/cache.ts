import { getGlobalTag, getIdTag } from "@/lib/dataCache"
import { revalidateTag } from "next/cache"

export const getProductGlobalTag = () => {
    return getGlobalTag("products")
}

export const getProductIdTag = (id: string) => {
    return getIdTag("products", id)
}

export const revalidateProductCache = (id: string) => {
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getProductGlobalTag())
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getProductIdTag(id))
}