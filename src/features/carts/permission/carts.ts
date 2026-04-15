import { UserType } from "@/types/user";

export const canUpdateCart = (userId: UserType) => {
    return userId.status === "Active";
}