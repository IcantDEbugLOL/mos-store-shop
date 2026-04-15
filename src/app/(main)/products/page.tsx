import AllProductsPage from "@/components/customer-page/allproductAction/all-products"

const allProduct = async () => {
    return (
        <div className="flex flex-col gap-6 md:gap-12">
            <AllProductsPage/>
        </div>
    )
}

export default allProduct