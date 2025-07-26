import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Pencil, Trash } from "@medusajs/icons"
import { Button, Container, FocusModal, Heading, IconButton, Input, Label, toast, usePrompt } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Controller, FormProvider, useForm } from "react-hook-form"
import { Offer } from "../../../api/admin/offers/route"
import { ActionMenu } from "../../components/action-menu"
import { Header } from "../../components/header"
import { Table } from "../../components/table"
import { sdk } from "../../lib/sdk"
import { FileUpload } from "../../components/file-upload"
import useTranslation from "../../lib/useTranslation"
const offerTrans = useTranslation("offer")
const Offers = () => {
    const form = useForm({
        defaultValues: {
            title: "",
            title_ar: "",
            title_en: "",
            price: 0,
            image: "",
        }
    })
    const [preview, setPreview] = useState(null)
    const [offers, setOffers] = useState<Offer[]>([])
    const [currentPage, setCurrentPage] = useState(0)
    const [open, setOpen] = useState(false)
    const [offerData, setOfferData] = useState(null)
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        form.reset()
        setPreview(null)
        setOfferData(null)
        setOpen(false)
    }
    const handleEdit = async (id) => {
        const response = await sdk.client.fetch(`/admin/offers/${ id }`)
        if (response.success) {
            setOfferData(response.offer)
            handleOpen()
        }
    }
    const handleSubmit = form.handleSubmit( async (data) => {
        const file = await sdk.admin.upload.create({files: [data.image]}).then(res => res.files[0])
        
        const response = await sdk.client.fetch('/admin/offers', {
            method: "POST",
            body: { ...data, image: file.url},
        })
        if (response.success) 
        {
            form.reset()
            setOpen(false)
            setPreview(null)
            setOffers(prev => [...prev, response.offer])
            toast.success(offerTrans("create_success"))
        }
    })
    const handleUpdate = form.handleSubmit(async data => {
        const { image, ..._data } = data
        let imageUrl = null
        if (image && typeof image !== "string") {
            const uploadedImage = await sdk.admin.upload.create({ files: [image] }).then(res => res.files[0])
            imageUrl = uploadedImage.url
        }
        else if (image){
            imageUrl = image
        }
        const response = await sdk.client.fetch(`/admin/offers/${ offerData.id }`, {
            method: "PUT",
            body: imageUrl ? { ..._data, image: imageUrl } : _data
        })
        if (response.success) {
            const { offer } = response
            handleClose()
            toast.success(offerTrans("add_success"))
            setOffers(prev => prev.map(_offer => _offer.id === offer?.[0].id ? offer?.[0] : _offer))
        }
    })
    const handleDeleteImage = () => {
        form.resetField("image")
        setPreview(null)
    }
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
        const response = await sdk.client.fetch(`/admin/offers/${id}`, {
            method: "DELETE"
        })
        if (response.success) {
            toast.success(offerTrans("delete_success"))
            setOffers(prev => prev.filter(offer => offer.id !== id))
        }
    }
    useEffect(() => {
        ( async () => {
            const response = await sdk.client.fetch('/admin/offers')
            setOffers(response.offers)
        })()
    }, [])
    useEffect(() => {
        if (!offerData) return;
        form.setValue("title", offerData.title || null)
        form.setValue("title_ar", offerData.title_ar || null)
        form.setValue("title_en", offerData.title_en || null)
        form.setValue("price", offerData.price || "")
        setPreview(offerData.image)
    }, [offerData])
    // const offerTrans = useTranslation("offer")
    const commonTrans = useTranslation("common")
    return (
        <Container className="p-0">
            <Header 
                title={offerTrans("offers")}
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
                            {offerTrans("create")}
                        </FocusModal.Title>
                    </div> 
                    <FormProvider {...form}>
                        <form>
                            <FocusModal.Header>
                                <div className="flex items-center justify-end gap-x-2">
                                    <FocusModal.Close asChild>
                                        <Button size="small" variant="secondary">
                                            {commonTrans("cancel")}
                                        </Button>
                                    </FocusModal.Close>
                                    {
                                        offerData === null ?
                                        <Button type="submit" size="small" onClick={ handleSubmit }>{commonTrans("save")}</Button> :
                                        <Button type="submit" size="small" onClick={ handleUpdate }>{commonTrans("update")}</Button>
                                    }
                                </div>
                            </FocusModal.Header>
                            <FocusModal.Body>
                                <div className="flex flex-1 flex-col items-center overflow-y-auto">
                                    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-y-8 px-2 py-16">
                                        <div>
                                            <Heading className="capitalize">
                                                {offerTrans("create")}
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
                                                name="title_ar"
                                                render={({ field }) => {
                                                return (
                                                    <div className="flex flex-col space-y-2">
                                                        <div className="flex items-center gap-x-1">
                                                            <Label size="small" weight="plus">
                                                                {commonTrans("title_ar")}
                                                            </Label>
                                                        </div>
                                                        <Input {...field} />
                                                    </div>
                                                )
                                                }}
                                            />
                                            <Controller
                                                control={form.control}
                                                name="title_en"
                                                render={({ field }) => {
                                                return (
                                                    <div className="flex flex-col space-y-2">
                                                        <div className="flex items-center gap-x-1">
                                                            <Label size="small" weight="plus">
                                                                {commonTrans("title_en")}
                                                            </Label>
                                                        </div>
                                                        <Input {...field} />
                                                    </div>
                                                )
                                                }}
                                            />
                                            <Controller
                                                control={form.control}
                                                name="price"
                                                render={({ field }) => {
                                                return (
                                                    <div className="flex flex-col space-y-2">
                                                        <div className="flex items-center gap-x-1">
                                                            <Label size="small" weight="plus">
                                                                {commonTrans("price")}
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
                                                    <div className="flex flex-col space-y-2">
                                                        {
                                                            preview ?
                                                            <div className="relative overflow-hidden max-h-36" style={ {height: "160px" }}>
                                                                <IconButton variant="transparent" size="small" className="absolute top-0 right-0" onClick={ handleDeleteImage }>
                                                                    <Trash className="text-red-500"/>
                                                                </IconButton>
                                                                <img src={ preview } alt="Side image preview" className="mx-auto max-h-full max-w-full h-full object-cover"/>
                                                            </div> :
                                                            <FileUpload label={commonTrans("title")} formats={ ["png", "jpg", "jpeg"] } name={ field.name } onUploaded={ (fileObj) => handleFileUpload(field, fileObj) }/>
                                                        }
                                                    </div>
                                                )
                                                }}
                                            />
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
                                            icon: <Pencil />,
                                            label: commonTrans("edit"),
                                            onClick: () => handleEdit(id)
                                        },
                                        {
                                            icon: <Trash />,
                                            label: commonTrans("delete"),
                                            onClick: () => handleDelete(id)
                                        }
                                    ]
                                }
                            ]}/>
                        }
                    }
                ]}
                data={ offers }
                pageSize={ 1 }
                count={ 1 }
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />
        </Container>
    )
}

export const config = defineRouteConfig({
    label: offerTrans("offers"),
})

export default Offers