import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { ProductCategoryDTO } from "@medusajs/framework/types"
import { Button, Container, Divider, Select } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Header } from "../components/header"
import { sdk } from "../lib/sdk"
import useTranslation from "../lib/useTranslation"



const ProductBrandWidget = ({ data }: { data: ProductCategoryDTO }) => {
    const [brands, setBrands] = useState<null | []>()
    const [productBrand, setProductBrand] = useState<string>()
    const [selectedBrand, setSelectedBrand] = useState<string>()
    const productsTrans = useTranslation("products")
    const commonTrans = useTranslation("common")

    useEffect(() => {
        (async () => {
            const { brands } = await sdk.client.fetch('/admin/brands') as { brands: [] } || { brands: [] }
            const { product } =  await sdk.admin.product.retrieve(data?.id, { fields: "+brand.*"})
            
            setBrands(brands)
            setProductBrand(product?.brand?.id)
            setSelectedBrand(product?.brand?.id)
        })()
    }, [])
    
    const handleSubmit = async () => {
        const response = await sdk.client.fetch('/admin/product_brand', {
            method: "POST",
            body: { product_id: data?.id, brand_id: selectedBrand }
        })
    }   

    const handleValueChange = (id: string) => {
        setSelectedBrand(id)
    }

    return (
        <Container className="p-0">
            <Header 
                title={ productsTrans("brand") }
            />
            <Divider />
            <div className="py-4 px-6 flex justify-between items-center">
                <Select value={ selectedBrand } onValueChange={ handleValueChange }>
                    <Select.Trigger>
                        <Select.Value placeholder={ productsTrans("select_brand") }/>
                    </Select.Trigger>
                    <Select.Content> 
                        <Select.Item value='null'>{ commonTrans("none_label") }</Select.Item>
                        {
                            brands?.map(brand =>
                                <Select.Item key={ brand?.id } value={ brand?.id }>{ brand.title }</Select.Item>
                            )
                        }
                    </Select.Content>
                </Select>
                <Button variant="secondary" disabled={ selectedBrand === productBrand } onClick={ handleSubmit } className="ms-4">{ commonTrans("save") }</Button>
            </div>
            
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product.details.side.after"
})

export default ProductBrandWidget