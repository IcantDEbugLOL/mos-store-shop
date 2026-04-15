export const formatPrice = (price: number): string => {
    const newPrice = new Intl.NumberFormat("th-TH", {
        style: "currency",
        currency: "THB",
    }).format(price);
    return newPrice
}