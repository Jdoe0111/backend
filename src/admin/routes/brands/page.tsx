import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Pencil, Trash } from "@medusajs/icons"
import { Button, Container, FocusModal, Heading, IconButton, Input, Label, toast, usePrompt } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Controller, FormProvider, useForm } from "react-hook-form"
import { Brand } from "../../../api/admin/brands/route"
import { ActionMenu } from "../../components/action-menu"
import { Header } from "../../components/header"
import { Table } from "../../components/table"
import { sdk } from "../../lib/sdk"
import { FileUpload } from "../../components/file-upload"
import useTranslation from "../../lib/useTranslation"

const brandTrans = useTranslation("brand")
const Brands = () => {
    const form = useForm({
        
        defaultValues: {
            title: "",
            image: ""
        }
    })
    const [preview, setPreview] = useState(null)
    const [brands, setBrands] = useState<Brand[]>([])
    const [currentPage, setCurrentPage] = useState(0)
    const [open, setOpen] = useState(false)
    const [brandData, setBrandData] = useState(null)
    const commonTrans = useTranslation("common")
    const productsTrans = useTranslation("products")
    // const brandTrans = useTranslation("brand")
    
    const handleSubmit = form.handleSubmit( async (data) => {
        const file = await sdk.admin.upload.create({files: [data.image]}).then(res => res.files[0])
        
        const response = await sdk.client.fetch('/admin/brands', {
            method: "POST",
            body: { ...data, image: file.url},
        })
        if (response.success) 
        {
            form.reset()
            setOpen(false)
            setPreview(null)
            setBrands(prev => [...prev, response.brand])
            toast.success(brandTrans("create_success"))
        }
    })
    useEffect(() => {
        ( async () => {
            const response = await sdk.client.fetch('/admin/brands')
            setBrands(response.brands)
        })()
    }, [])
    const handleFileUpload = (field, fileObj) => {
        setPreview(fileObj[0].url || null)
        return field.onChange(fileObj?.[0].file)
    }
    const prompt = usePrompt()
    const handleDelete = async (id: string) => {
        const res = await prompt({
            title: "Are you sure?",
            description: "You are about to delete the item. This action cannot be undone.",
            confirmText: "Delete",
            cancelText: "Cancel",
        })
        if (!res) {
            return
        }
        const response = await sdk.client.fetch(`/admin/brands/${id}`, {
            method: "DELETE"
        })
        if (response.success) {
            toast.success(brandTrans("delete_success"))
            setBrands(prev => prev.filter(brand => brand.id !== id))
            setBrandData(null)
            form.reset()
        }
    }
    const handleEdit = async (id: string) => {
        const response = await sdk.client.fetch(`/admin/brands/${ id }`)
        if (response.success) {
            setBrandData(response.brand)
            setOpen(true)
        }
    }
    const handleClose = () => {
        form.reset()
        setPreview(null)
        setBrandData(null)
        setOpen(false)
    }
    const handleDeleteImage = () => {
        setPreview(null)
        form.resetField("image")
    }
    const handleUpdate = form.handleSubmit(async data => {
        const { image, ..._data } = data
        let imageUrl = null
        if (image && typeof image !== "string") {
            const uploadedImage = await sdk.admin.upload.create({ files: [image] }).then(res => res.files[0])
            imageUrl = uploadedImage.url
        }else if (image){
            imageUrl = image
        }
        const response = await sdk.client.fetch(`/admin/brands/${ brandData.id }`, {
            method: "PUT",
            body: imageUrl ? { ..._data, image: imageUrl } : _data
        })
        if (response.success) {
            const { brand } = response
            handleClose()
            toast.success(brandTrans("add_success"))
            setBrands(prev => [brand, ...prev.filter(_brand => _brand.id !== brand.id)])
        }
    })
    useEffect(() => {
        if (brandData === null) return;
        form.setValue("title", brandData.title)
        setPreview(brandData.image)
    }, [brandData])
    return (
        <Container className="p-0">
            <Header 
                title={brandTrans("brands")}
                actions={[
                    {
                        type: "button",
                        props: {
                            children: commonTrans("create"),
                            onClick: () => setOpen(true)
                        }
                    }
                ]}
            />
            <FocusModal open={ open } onOpenChange={ () => setOpen(false)}>
                <FocusModal.Content>
                    <div className="sr-only">
                        <FocusModal.Title> 
                            {brandTrans("create")}
                        </FocusModal.Title>
                    </div> 
                    <FocusModal.Header>
                        <div className="flex items-center justify-end gap-x-2">
                            <FocusModal.Close asChild>
                                <Button size="small" variant="secondary">
                                    {commonTrans("cancel")}
                                </Button>
                            </FocusModal.Close>
                            {
                                brandData === null ?
                                <Button type="submit" size="small" onClick={ handleSubmit }>{commonTrans("save")}</Button> :
                                <Button type="submit" size="small" onClick={ handleUpdate }>{commonTrans("update")}</Button>
                            }
                        </div>
                    </FocusModal.Header>
                    <FormProvider {...form}>
                        <form>
                            <FocusModal.Body>
                                <div className="flex flex-1 flex-col items-center overflow-y-auto">
                                    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-y-8 px-2 py-16">
                                        <div>
                                            <Heading className="capitalize">
                                                {brandTrans("create")}
                                            </Heading>
                                        </div>
                                        <div className="space-y-4">
                                            <Controller
                                                control={form.control}
                                                name="title"
                                                render={({ field }) => {
                                                return (
                                                    <div className="flex flex-col space-y-2">
                                                        <div className="flex items-center gap-x-1">
                                                            <Label size="small" weight="plus">
                                                                {commonTrans("title")}
                                                            </Label>
                                                        </div>
                                                        <Input {...field} />
                                                    </div>
                                                )
                                                }}
                                            />
                                            <Controller
                                                control={form.control}
                                                name="image"
                                                render={({ field }) => {
                                                return (
                                                    preview ?
                                                    <div className="relative overflow-hidden max-h-36" style={ {height: "160px" }}>
                                                        <IconButton variant="transparent" size="small" className="absolute top-0 right-0" onClick={ handleDeleteImage }>
                                                            <Trash className="text-red-500"/>
                                                        </IconButton>
                                                        <img src={ preview } alt="Side image preview" className="mx-auto max-h-full max-w-full h-full object-cover"/>
                                                    </div> :
                                                    <FileUpload label={brandTrans("image")} formats={ ["png", "jpg", "jpeg"] } name={ field.name } onUploaded={ (fileObj) => handleFileUpload(field, fileObj) }/>
                                                )
                                                }}
                                            />
                                            {
                                            }
                                        </div>
                                    </div>
                                </div>
                            </FocusModal.Body>
                        </form>
                    </FormProvider>
                </FocusModal.Content>
            </FocusModal>
            <Table
                columns={[
                    {
                        key: "title",
                        label: commonTrans("title"),
                    },
                    {
                        key: "id",
                        label: commonTrans("actions"),
                        render: (id) => {
                            return <ActionMenu groups={[
                                {
                                    actions: [
                                        {
                                            icon: <Trash />,
                                            label: commonTrans("delete"),
                                            onClick: () => handleDelete(id)
                                        },
                                        {
                                            icon: <Pencil />,
                                            label: commonTrans("edit"),
                                            onClick: () => handleEdit(id)
                                        }
                                    ]
                                }
                            ]}/>
                        }
                    }
                ]}
                data={ brands }
                pageSize={ 1 }
                count={ 1 }
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />
        </Container>
    )
}

export const config = defineRouteConfig({
    label: brandTrans("brands"),
})

export default Brands