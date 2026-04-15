import { getGlobalTag, getIdTag } from '@/lib/dataCache'
import { revalidateTag } from 'next/cache'

export const getCategoryGlobalTag = () => {
    return getGlobalTag("categories")
}

export const getCategoryIdTag = (id: string) => {
    return getIdTag("categories", id) 
}

export const revalidateCategoryCache = (id: string) => {
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getCategoryGlobalTag())
    // @ts-expect-error: Next.js revalidateTag type mismatch during build
    revalidateTag(getCategoryIdTag(id))
}