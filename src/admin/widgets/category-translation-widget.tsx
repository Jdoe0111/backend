import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { PencilSquare, PenPlus, Trash } from "@medusajs/icons"
import { Button, Container, Divider, Drawer, IconButton, Input, Label, Textarea, toast } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { Header } from "../components/header"
import { sdk } from "../lib/sdk"

const CategoryTranslation = ({ data: { id, metadata } }: { data: { id:string } }) => {
    const [translations, setTranslations] = useState({} as { [key:string]: string })
    const [translation, setTranslation] = useState<{ [key:string]: string } | null>(null)
    const [lang, setLang] = useState<string | null>(null)
    const [open, setOpen] = useState<boolean>(false)
    const { control, setValue, handleSubmit, reset } = useForm({
        defaultValues: {
            locale: lang,
            title: "",
            description: "",
        }
    })
    const handleOpen = (lang: string) => {
        const translation = translations[lang]
        if (translation) {
            setValue("title", translation?.title)
            setValue("description", translation?.description)
            // setTranslation(translation)
        }
        setValue("locale", lang)
        setLang(lang)
        setOpen(true)
    }
    const handleClose = () => {
        setOpen(false)
        setLang(null)
        // setTranslation(null)
        reset()
    }
    const handleFormSubmit = handleSubmit(async (data) => {
        const { product_category } = await sdk.admin.productCategory.update(id,
            { metadata:
                { ...metadata, translation: JSON.stringify({ ...translations, [lang]: data }) }
            }
        ) || {}
        const translation = JSON.parse(product_category.metadata?.translation || "{}")
        handleClose()
        toast.success("Translation created successfully!")
        window.location.reload()
        setTranslations(prev => ({...prev, [translation.locale]: translation}))
    })
    const handleDelete = async (lang: string) => {
        const { product_category } = await sdk.admin.productCategory.update(id, { metadata: { ...metadata, translation: { ...metadata.translation, [lang]: null } } })
        if (!product_category) toast.error("Failed to delete the translation!")
        setTranslations(prev => Object.fromEntries(Object.entries(prev).filter(translation => translation[1]?.locale !== lang)))
        toast.success("Translation was deleted successfully!")
    }
    useEffect(() => {
        ( async () => {
            const { product_category: { metadata: { translation } } } = await sdk.admin.productCategory.retrieve(id)
            if (translation) {
                setTranslations(JSON.parse(translation))
            }
        })()
    }, [])
    // console.log(metadata)
    return (
        <Container className="p-0">
            <Header 
                title="Translation"
            />
            <Divider />
            <Drawer open={ open } onOpenChange={ handleClose }>
                <Drawer.Content>
                    <Drawer.Header>
                        <Drawer.Title>{ lang === "ar" ? "Arabic" : "English" } translations</Drawer.Title>
                    </Drawer.Header>
                    <Drawer.Body>
                        <div className="space-y-4">
                            <Controller 
                                name="title"
                                control={ control }
                                render={({ field }) =>
                                    <div className="space-y-1">
                                        <Label size="small" weight="plus">Title</Label>
                                        <Input { ...field }/>
                                    </div>
                                }
                            />
                            <Controller 
                                name="description"
                                control={ control }
                                render={({ field }) =>
                                    <div className="space-y-1">
                                        <Label size="small" weight="plus">Description</Label>
                                        <Textarea { ...field } />
                                    </div>
                                }
                            />
                        </div>
                    </Drawer.Body>
                    <Drawer.Footer>
                        <Drawer.Close asChild>
                            <Button variant="secondary">Cancel</Button>
                        </Drawer.Close>
                        {/* {
                            translation
                            ? <Button variant="secondary" onClick={ handleUpdate }>Update</Button>
                            : <Button variant="secondary" onClick={ handleFormSubmit }>Save</Button>
                        } */}
                        <Button variant="secondary" onClick={ handleFormSubmit }>Save</Button>
                    </Drawer.Footer>
                </Drawer.Content>
            </Drawer>
            <div className="p-6 space-y-2">
                <div className="flex items-center justify-between">
                    <span>English</span>
                    <div className="flex items-center gap-3">
                        {
                            translations.en &&
                            <IconButton onClick={ () => handleDelete("en") }>
                                <Trash />
                            </IconButton>
                        }
                        <IconButton onClick={ () => handleOpen("en") }>
                            {
                                translations.en 
                                ? <PencilSquare />
                                : <PenPlus />
                            }
                        </IconButton>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span>Arabic</span>
                    <div className="flex items-center gap-3">
                        {
                            translations.ar &&
                            <IconButton onClick={ () => handleDelete("ar") }>
                                <Trash />
                            </IconButton>
                        }
                        <IconButton onClick={ () => handleOpen("ar") }>
                            {
                                translations.ar
                                ? <PencilSquare />
                                : <PenPlus />
                            }
                        </IconButton>
                    </div>
                </div>
            </div>
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product_category.details.side.after"
})

export default CategoryTranslation