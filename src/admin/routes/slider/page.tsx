import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Pencil, Trash } from "@medusajs/icons"
import { Button, Container, FocusModal, Heading, IconButton, Input, Label, toast, usePrompt } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { ActionMenu } from "../../components/action-menu"
import { FileType, FileUpload } from "../../components/file-upload"
import { Header } from "../../components/header"
import { Table } from "../../components/table"
import { sdk } from "../../lib/sdk"
import useTranslation from "../../lib/useTranslation"

const sliderTrans = useTranslation("slider")
const Slider = () => {
    const [open, setOpen] = useState<boolean>(false)
    const [preview, setPreview] = useState<string | null>(null)
    const [slides, setSlides] = useState([])
    const [slideData, setSlideData] = useState(null)
    const prompt = usePrompt()
    // const sliderTrans = useTranslation("slider")
    const commonTrans = useTranslation("common")
    const handleModalOpen = () => {
        setOpen(true)
    }
    const handleModalClose = () => {
        setOpen(false)
        setPreview(null)
        setSlideData(null)
        reset()
    }
    const handleImageUpload = (field:any, fileObject:FileType[]) => {
        const [image] = fileObject
        field.onChange(image.file)
        setPreview(image.url)
    }
    const handleDeleteImage = () => {
        resetField("image")
        setPreview(null)
    }
    const handleEdit = async (id) => {
        const response = await sdk.client.fetch(`/admin/slides/${ id }`)
        if (response.success) {
            setSlideData(response.slide)
            handleModalOpen()
        }
    }
    const { handleSubmit, resetField, setValue, reset, control } = useForm({
        defaultValues: {
            title: "",
            title_ar: "",
            title_en: "",
            description: "",
            description_ar: "",
            description_en: "",
            image: null,
        }
    })
    const handleFormSubmit = handleSubmit(async (data) => {
        const { image, ..._data } = data
        const uploadedImage = await sdk.admin.upload.create({ files: [image] }).then(res => res.files[0])
        const response = await sdk.client.fetch('/admin/slides', {
            method: "POST",
            body: { ..._data, image: uploadedImage.url }
        })
        if (response.success) {
            handleModalClose()
            setSlides(prev => [...prev, response.slide])
            toast.success(sliderTrans("create_success"))
        }
    })
    const handleUpdate = handleSubmit(async data => {
        const { image, ..._data } = data
        let imageUrl = null
        if (image && typeof image !== "string") {
            const uploadedIcon = await sdk.admin.upload.create({ files: [image] }).then(res => res.files[0])
            imageUrl = uploadedIcon.url
        }
        else if (image){
            imageUrl = image
        }
        const response = await sdk.client.fetch(`/admin/slides/${ slideData.id }`, {
            method: "PUT",
            body: imageUrl ? { ..._data, image: imageUrl } : _data
        })
        if (response.success) {
            const { slide } = response
            handleModalClose()
            toast.success(sliderTrans("add_success"))
            setSlides(prev => [slide, ...prev.filter(_slide => _slide.id !== slide.id)])
        }
    })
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
        const response = await sdk.client.fetch(`/admin/slides/${id}`, {
            method: "DELETE"
        })
        if (response.success) {
            toast.success(sliderTrans("delete_success"))
            setSlides(prev => prev.filter(slide => slide.id !== id))
        }
    }
    useEffect(() => {
        ( async () => {
            const response = await sdk.client.fetch('/admin/slides')
            if (response.success) setSlides(response.slides)
        })()
    }, [])
    useEffect(() => {
        if (!slideData) return;
        setValue("title", slideData.title || null)
        setValue("description", slideData.description || "")
        setValue("title_ar", slideData.title_ar || null)
        setValue("description_ar", slideData.description_ar || "")
        setValue("title_en", slideData.title_en || null)
        setValue("description_en", slideData.description_en || "")
        setPreview(slideData.image)
    }, [slideData])
    return (
        <Container className="p-0">
            <Header 
                title={sliderTrans("slider")}
                actions={[
                    {
                        type: "button",
                        props: {
                            children: commonTrans("create"),
                            onClick: handleModalOpen
                        }
                    }
                ]}
            />
            <FocusModal open={ open } onOpenChange={ handleModalClose }>
                <FocusModal.Content>
                    <FocusModal.Header>
                        <div className="flex gap-x-2">
                            <FocusModal.Close asChild>
                                <Button size="small" variant="transparent">{commonTrans("cancel")}</Button>
                            </FocusModal.Close>
                            {
                                slideData === null ?
                                <Button size="small" variant="transparent" onClick={ handleFormSubmit }>{commonTrans("save")}</Button> :
                                <Button size="small" variant="transparent" onClick={ handleUpdate }>{commonTrans("update")}</Button>
                            }
                        </div>
                    </FocusModal.Header>
                    <FocusModal.Body>
                        <div className="flex flex-1 flex-col items-center max-h-[600px] overflow-y-auto max-h-[550px]">
                            <div className="mx-auto flex w-full max-w-[720px] flex-col gap-y-4 px-2 py-8">
                                <Heading>{sliderTrans("create")}</Heading>
                                <Controller 
                                    control={ control }
                                    name="title"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("title")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="title_ar"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("title_ar")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="title_en"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("title_en")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="description"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("description")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="description_ar"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("description_ar")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="description_en"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("description_en")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="image"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            {
                                                preview ?
                                                <div className="relative overflow-hidden" style={ {height: "160px" }}>
                                                    <IconButton variant="transparent" size="small" className="absolute top-0 right-0" onClick={ handleDeleteImage }>
                                                        <Trash className="text-red-500"/>
                                                    </IconButton>
                                                    <img src={ preview } alt="Side image preview" className="mx-auto max-h-full max-w-full h-full object-cover"/>
                                                </div> :
                                                <FileUpload 
                                                    formats={ ["png", "jpg", "jpeg"] }
                                                    label={sliderTrans("slide_image")}
                                                    onUploaded={ fileObject => handleImageUpload(field, fileObject) }
                                                />
                                            }
                                        </div>
                                    }
                                />
                            </div>
                        </div>
                    </FocusModal.Body>
                </FocusModal.Content>
            </FocusModal>
            <Table 
                columns={[
                    {
                        key: "title",
                        label: commonTrans("title")
                    },
                    {
                        key: "id",
                        label: commonTrans("actions"),
                        render: id => <ActionMenu groups={[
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
                ]}
                data={ slides }
                count={ 1 }
                currentPage={ 1 }
                pageSize={ 1 }
                setCurrentPage={ () => null }
            />
        </Container>
    )
}

export const config = defineRouteConfig({
    label: sliderTrans("slider"),
})

export default Slider