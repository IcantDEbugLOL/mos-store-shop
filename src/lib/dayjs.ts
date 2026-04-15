import dayjs from "dayjs";
import relativeItem from "dayjs/plugin/relativeTime";
import localizedFormat from "dayjs/plugin/localizedFormat";

dayjs.extend(localizedFormat);
dayjs.extend(relativeItem);

export default dayjs;