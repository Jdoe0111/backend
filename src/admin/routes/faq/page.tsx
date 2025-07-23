import { defineRouteConfig } from "@medusajs/admin-sdk"
import { PencilSquare, Trash } from "@medusajs/icons"
import { Button, Container, createDataTableColumnHelper, DataTable, Drawer, Heading, Input, Label, Textarea, useDataTable } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { SingleColumnLayout } from "../../layouts/single-column-layout"
import { sdk } from "../../lib/sdk"
import useTranslation from "../../lib/useTranslation"

const faqTrans = useTranslation("faq")
const FAQ = () => {
    const [data, setData] = useState([])
    const [open, setOpen] = useState(false)
    const [edit, setEdit] = useState(false)
    const [record, setRecord] = useState(null)
    console.log(data)    
    const columnHelper = createDataTableColumnHelper<typeof data[0]>()
    // const faqTrans = useTranslation("faq")
    const commonTrans = useTranslation("common")
    const columns = [
        columnHelper.accessor("question", {
                header: faqTrans("question"),
            }
        ),
        columnHelper.accessor("answer", {
                header: faqTrans("answer"),
            }
        ),
        columnHelper.action({
            actions: [
                {
                    label: commonTrans("edit"),
                    icon: <PencilSquare />,
                    onClick: context => handleEdit(context)
                },
                {
                    label: commonTrans("delete"),
                    icon: <Trash />,
                    onClick: context => handleDelete(context)
                }
            ]
        }),
    ]

    const table = useDataTable({
        columns,
        data: data,
        rowCount: data.length,
    })

    const { control, handleSubmit, reset, setValue } = useForm({
        defaultValues: {
            question: "",
            answer: "",
            question_ar: "",
            answer_ar: "",
            question_en: "",
            answer_en: "",
        }
    })

    const handleOpen = () => {
        setOpen(true)
    }

    const handleFormSubmit = handleSubmit(async (data) => {
        const response = await sdk.client.fetch("admin/faqs", {
            method: "POST",
            body: data
        })
        if (response.success) {
            setData(prev => [...prev, response.faq])
            setOpen(false)
            reset()
        }
    })

    const handleDelete = async (context) => {
        const id = context.row.original.id
        const response = await sdk.client.fetch(`/admin/faqs/${ id }`, { method: "DELETE" })
        if (response.success) setData(prev => prev.filter(record => record.id !== id))
    }
    const handleEdit = async (context) => {
        const id = context.row.original.id
        const response = await sdk.client.fetch(`/admin/faqs/${ id }`)
        if (response.success) {
            setRecord(response.faq)
            setValue("question", response.faq.question)
            setValue("answer", response.faq.answer)
            setValue("question_ar", response.faq.question_ar)
            setValue("answer_ar", response.faq.answer_ar)
            setValue("question_en", response.faq.question_en)
            setValue("answer_en", response.faq.answer_en)
            setEdit(true)
            setOpen(true)
        }
    }
    const handleUpdate = handleSubmit(async (data) => {
        const response = await sdk.client.fetch(`admin/faqs/${ record.id }`, {
            method: "PUT",
            body: data
        })
        if (response.success) {
            setData(prev => prev.map(question => question.id === record.id ? response.faq : question))
            handleClose()
        }
    })

    const handleClose = () => {
        setOpen(false)
        setEdit(false)
        reset()
    }
    
    useEffect(() => {
        ( async () => {
            const response = await sdk.client.fetch("/admin/faqs")
            if (response.success) {
                setData(response.faqs)
                setOpen(false)
                reset()
            }
        })()
    }, [])
    
    return (
        <SingleColumnLayout>
            <Container className="p-0">
                <Drawer open={ open } onOpenChange={ handleClose }>
                    <Drawer.Content>
                        <Drawer.Header>{faqTrans("faq")}</Drawer.Header>
                        <Drawer.Body>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="question"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("question")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="answer"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("answer")}</Label>
                                            <Textarea { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="question_ar"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("question_ar")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="answer_ar"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("answer_ar")}</Label>
                                            <Textarea { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="question_en"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("question_en")}</Label>
                                            <Input { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                            <div>
                                <Controller 
                                    control={ control }
                                    name="answer_en"
                                    render={({ field }) => 
                                        <div className="space-y-2">
                                            <Label size="small" weight="plus">{faqTrans("answer_en")}</Label>
                                            <Textarea { ...field } />
                                        </div>
                                    }
                                />
                            </div>
                        </Drawer.Body>
                        <Drawer.Footer>
                            <Drawer.Close asChild>
                                <Button variant="secondary">{commonTrans("cancel")}</Button>
                            </Drawer.Close>
                            {
                                edit 
                                ? <Button variant="secondary" onClick={ handleUpdate }>{commonTrans("update")}</Button>
                                : <Button variant="secondary" onClick={ handleFormSubmit }>{commonTrans("save")}</Button>
                            }
                        </Drawer.Footer>
                    </Drawer.Content>
                </Drawer>
                <DataTable instance={ table }>
                    <DataTable.Toolbar>
                        <div className="flex w-full justify-between">
                            <Heading>{faqTrans("faqs")}</Heading>
                            <Button size="small" onClick={ handleOpen }>{commonTrans("create")}</Button>
                        </div>
                    </DataTable.Toolbar>
                    <DataTable.Table />
                </DataTable>
            </Container>
        </SingleColumnLayout>
    )
}

export const config = defineRouteConfig({
    label: faqTrans("faqs")
})

export default FAQ