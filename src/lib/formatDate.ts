import dayjs from "@/lib/dayjs";

const formatDate = (date: Date | null | undefined) => {
    if(!date){
        return "-"
    }

    return dayjs(date).format("DD/MM/YYYY HH:mm");
}

export default formatDate;

formatDate(new Date("2026-04-05T10:32:04.802Z"))