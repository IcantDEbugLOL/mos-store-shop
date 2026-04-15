import { getGlobalTag, getIdTag } from "@/lib/dataCache";
import { revalidateTag } from "next/cache";

export const getUserGlobalTag = () => {
    return getGlobalTag("users")
}

export const getUserIdtag = (id: string) => {
    return getIdTag("users", id)
}

export const revalidateUserCache = (id: string) => {
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getUserGlobalTag())
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getUserIdtag(id))
}