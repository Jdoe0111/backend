import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Button, Container, FocusModal, Heading, IconButton, Input, Label, Textarea, toast, usePrompt } from "@medusajs/ui"
import { Header } from "../../components/header"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { FileType, FileUpload } from "../../components/file-upload"
import { Pencil, Trash } from "@medusajs/icons"
import { sdk } from "../../lib/sdk"
import { Table } from "../../components/table"
import { ActionMenu } from "../../components/action-menu"
import { Socials as SocialsType } from "../../../api/admin/socials/route"
import Svg from "../../components/svg"
import useTranslation from "../../lib/useTranslation"
const socialsTrans = useTranslation("socials")
const Socials = () => {
    const [open, setOpen] = useState<boolean>(false)
    const [preview, setPreview] = useState<string | null>(null)
    const [socials, setSocials] = useState([])
    const [socialsData, setSocialsData] = useState<null | SocialsType>(null)
    // const socialsTrans = useTranslation("socials")
    const commonTrans = useTranslation("common")
    const prompt = usePrompt()
    const handleOpen = () => {
        setOpen(true)
    }
    const handleClose = () => {
        reset()
        setPreview(null)
        setSocialsData(null)
        setOpen(false)
    }
    const handleEdit = async (id) => {
        const response = await sdk.client.fetch(`/admin/socials/${ id }`)
        if (response.success) {
            setSocialsData(response.socials)
            handleOpen()
        }
    }
    const { handleSubmit, resetField, setValue, reset, control } = useForm({
        defaultValues: {
            title: "",
            value: "",
            url: "",
            icon: "",
        }
    })
    const handleIconUpload = (field:any , fileObj:FileType[]) => {
        const [icon] = fileObj
        field.onChange(icon.file)
        setPreview(icon.url)
    }
    const handleDeleteImage = () => {
        resetField("icon")
        setPreview(null)
    }
    const handleFormSubmit = handleSubmit(async data => {
        const { icon, ..._data } = data
        let iconUrl = null
        if (icon) {
            const uploadedIcon = await sdk.admin.upload.create({ files: [icon] }).then(res => res.files[0])
            iconUrl = uploadedIcon.url
        }
        const response = await sdk.client.fetch("/admin/socials", {
            method: "POST",
            body: iconUrl ? { ..._data, icon: iconUrl } : _data
        })
        if (response.success) {
            handleClose()
            toast.success(socialsTrans("create_success"))
            setSocials(prev => [...prev, response.socials])
        }
    })
    const handleUpdate = handleSubmit(async data => {
        const { icon, ..._data } = data
        let iconUrl = null
        if (icon && typeof icon !== "string") {
            const uploadedIcon = await sdk.admin.upload.create({ files: [icon] }).then(res => res.files[0])
            iconUrl = uploadedIcon.url
        }
        else if (icon){
            iconUrl = icon
        }
        console.log(data)
        const response = await sdk.client.fetch(`/admin/socials/${ socialsData.id }`, {
            method: "PUT",
            body: iconUrl ? { ..._data, icon: iconUrl } : _data
        })
        if (response.success) {
            const { socials } = response
            handleClose()
            toast.success(socialsTrans("add_success"))
            setSocials(prev => [socials, ...prev.filter(social => social.id !== socials.id)])
        }
    })
    const handleDelete = async (id: string) => {
        const res = await prompt({
            title: "Are you sure?",
            description: "You are about to delete the item. This action cannot be undone.",
            confirmText: "Delete",
            cancelText: "Cancel",
        })
        if (!res) return
        const response = await sdk.client.fetch(`/admin/socials/${id}`, {
            method: "DELETE"
        })
        if (response.success) {
            toast.success(socialsTrans("delete_success"))
            setSocials(prev => prev.filter(social => social.id !== id))
        }
    }
    useEffect(() => {
        ( async () => {
            const response = await sdk.client.fetch("/admin/socials")
            if (response.success) setSocials(response.socials)
        })()
    }, [])
    useEffect(() => {
        if (!socialsData) return;
        setValue("icon", socialsData.icon || null)
        setValue("name", socialsData.name || "")
        setValue("value", socialsData.value || "")
        setPreview(socialsData.icon)
    }, [socialsData])
    
    const columns = [
        {
            key: "icon",
            label: commonTrans("icon") || "Icon",
            render: (icon: string) => <Svg url={ icon } className="h-6 w-6 bg-transparent text-gray-200"/>
        },
        {
            key: "name",
            label: commonTrans("name")
        },
        {
            key: "value",
            label: commonTrans("value")
        },
        {
            key: "url",
            label: commonTrans("url")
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
        },
    ]
    return (
        <Container className="p-0">
            <Header
                title={socialsTrans("socials")}
                actions={[
                    {
                        type: "button",
                        props: {
                            children: commonTrans("create"),
                            onClick: handleOpen,
                        }
                    }
                ]}
            />
            <FocusModal open={ open } onOpenChange={ handleClose }>
                <FocusModal.Content>
                    <FocusModal.Header>
                        <div className="flex gap-x-2">
                            <FocusModal.Close asChild>
                                <Button size="small" variant="transparent">{commonTrans("close")}</Button>
                            </FocusModal.Close>
                            {
                                socialsData === null ?
                                <Button size="small" variant="transparent" onClick={ handleFormSubmit }>{commonTrans("save")}</Button> :
                                <Button size="small" variant="transparent" onClick={ handleUpdate }>{commonTrans("update")}</Button>
                            }
                        </div>
                    </FocusModal.Header>
                    <FocusModal.Body>
                        <div className="flex flex-1 flex-col items-center overflow-y-auto">
                            <div className="mx-auto flex w-full max-w-[720px] flex-col gap-y-4 px-2 py-8">
                                <Heading>{socialsTrans("create")}</Heading>
                                <Controller 
                                    control={ control }
                                    name="name"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("name")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="value"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("value")}</Label>
                                            <Textarea { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="url"
                                    render={
                                        ({ field }) => 
                                        <div>
                                            <Label className="mb-2 block" size="small" weight="plus">{commonTrans("url")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                                <Controller 
                                    control={ control }
                                    name="icon"
                                    render={
                                        ({ field }) => 
                                        preview ?
                                        <div className="relative overflow-hidden max-h-36" style={ {height: "160px" }}>
                                            <IconButton variant="transparent" size="small" className="absolute top-0 right-0" onClick={ handleDeleteImage }>
                                                <Trash className="text-red-500"/>
                                            </IconButton>
                                            <img src={ preview } alt="Side image preview" className="mx-auto max-h-full max-w-full h-full object-cover"/>
                                        </div> :
                                        <FileUpload label={commonTrans("icon") || "Icon"} formats={ ["svg"] } onUploaded={ fileObj => handleIconUpload(field, fileObj) }/>
                                    }
                                />
                            </div>
                        </div>
                    </FocusModal.Body>
                </FocusModal.Content>
            </FocusModal>
            <Table 
                columns={ columns }
                count={ 1 }
                currentPage={ 1 }
                data={ socials }
                pageSize={ 1 }
                setCurrentPage={ () => null }
            />

        </Container>
    )
}

export const config = defineRouteConfig({
    label: socialsTrans("socials"),
})

export default Socials