export const generateOrderNumber = () => {
  const prefix = "ORD";
  const timestamp = new Date().getTime().toString().substring(3, 10); // ใช้ timestamp เพื่อความเป็นเอกลักษณ์
  const ramdom = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0"); // สุ่มตัวเลข 3 หลัก

  return `${prefix}-${timestamp}-${ramdom}`;
};