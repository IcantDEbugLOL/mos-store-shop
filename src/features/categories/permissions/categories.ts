import { UserType } from "@/types/user";

export const canCrateCategory = (user: UserType) => {
    return user.role === "Admin"
}

export const canUpdateCategory = (user: UserType) => {
    return user.role === "Admin"
}