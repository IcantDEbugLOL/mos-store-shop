export const generatePromptPayQR = async (amount: number) => {
  try {
    const promptpayId = process.env.NEXT_PUBLIC_PROMPTPAY_ID;

    if (!promptpayId) {
      throw new Error("PromptPay ID not found");
    }

    const formattedAmount = amount.toFixed(2);
    const data = `https://promptpay.io/${promptpayId}/${formattedAmount}`;

    return data;

  } catch (error) {
    console.error("Error generating PromptPay QR code:", error);
    throw new Error("Failed to generate PromptPay QR code");
  }
};