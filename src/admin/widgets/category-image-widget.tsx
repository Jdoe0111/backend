import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { ProductCategoryDTO } from "@medusajs/framework/types"
import { Plus } from "@medusajs/icons"
import { Button, Container, Divider } from "@medusajs/ui"
import { ChangeEvent, useRef, useState } from "react"
import { Header } from "../components/header"
import { sdk } from "../lib/sdk"
import { toast } from "@medusajs/ui"
import useTranslation from "../lib/useTranslation"

const CategoryImageWidget = ({ data }: { data: ProductCategoryDTO }) => {
    const [preview, setPreview] = useState<string | null>(null)
    const [newImage, setNewImage] = useState<string | null>(null)
    const [image, setImage] = useState<string | null>(() => 
        data.metadata?.image ?
        `${import.meta.env.VITE_BACKEND_URL}${data.metadata?.image}`:
        null
    )
    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const { id, metadata } = data
        
    const handleSubmit = async () => {
        const [_, imageId] = newImage?.match(/^.+(\/static\/.+)$/) || []
        await sdk.admin.productCategory.update(id, { metadata: { ...metadata, image: imageId } })
        setNewImage(null)
        toast.success(categoryTrans("set_success"))
    }
    const handleSelectImage = () => {
        fileInputRef.current?.click()
    }
    const onUploaded = async (file: File) => {
        const { url } = await sdk.admin.upload.create({ files: [file] }).then(res => res.files[0])
        setNewImage(url)
    }
    const handleDelete = async () => {
        const [_, imageId] = newImage?.match(/^.+\/static\/(.+)$/) || image?.match(/^.+\/static\/(.+)$/) || []
        if (imageId) await sdk.admin.upload.delete(imageId)
        await sdk.admin.productCategory.update(id, { metadata: { ...metadata, image: "" } })
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
        setPreview(null)
        setImage(null)
        setNewImage(null)
        toast.success(categoryTrans("delete_success"))
    }
    const handleFileUploaded = (event: ChangeEvent<HTMLInputElement>) => {
        const [file] = event.target.files || []
        const previewUrl = file && URL.createObjectURL(file)
        setPreview(previewUrl)
        onUploaded(file)
    }
    const categoryTrans = useTranslation("category")
    const commonTrans = useTranslation("common")
    return (
        <Container className="p-0">
            <Header 
                title={categoryTrans("image")}
            />
            <Divider />
            <div className="py-4 px-6 flex justify-between items-center">
                <div className="w-12 h-12 border rounded-lg">
                    {
                        (preview || image) === null ?
                        <Button variant="transparent" className="w-full h-full" onClick={ handleSelectImage }>
                            <Plus />
                        </Button> :
                        <img src={ (preview || image) || '' } className="h-12 w-12 object-contain rounded-lg"/>
                    }
                </div>
                <form>
                    <input ref={ fileInputRef } hidden type="file" onChange={ handleFileUploaded }/>
                </form>
                <div className="space-x-2 rtl:space-x-reverse">
                    <Button size="small" variant="danger" disabled={ (preview || image) === null } onClick={ handleDelete }>{commonTrans("delete")}</Button>
                    <Button size="small" variant="secondary" disabled={ newImage === null } onClick={ handleSubmit }>{commonTrans("save")}</Button>
                </div>
            </div>
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product_category.details.side.after",
})

export default CategoryImageWidget