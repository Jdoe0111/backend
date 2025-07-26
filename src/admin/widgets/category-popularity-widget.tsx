import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Checkbox, Container, Divider, toast } from "@medusajs/ui"
import { Header } from "../components/header"
import { useState } from "react"
import { sdk } from "../lib/sdk"
import { ProductCategoryDTO } from "@medusajs/framework/types"

const CategoryPopularityWidget = ({ data: { id, metadata: _metadata } }: { data: ProductCategoryDTO }) => {
    const [popular, setPopular] = useState(_metadata?.is_popular ? true : false)
    const handleChange = async () => {
        setPopular(prev => !prev)
        const response = await sdk.admin.productCategory.update(id, { metadata: { ..._metadata, is_popular: !popular } })
        if (!response) toast.error("Failed to update category.")
        toast.success("Category updates successfully.")
    }
    return (
        <Container className="p-0">
            <Header 
                title="Popular category"
            />
            <Divider />
            <div className="py-4 px-6 flex gap-2 items-center">
                <Checkbox name="popular" checked={ popular } onClick={ handleChange }/> Popular
            </div>
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product_category.details.side.after"
})

export default CategoryPopularityWidget