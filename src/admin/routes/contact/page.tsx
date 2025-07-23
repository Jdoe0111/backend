import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Eye, Trash } from "@medusajs/icons"
import { Button, Container, createDataTableColumnHelper, DataTable, Divider, FocusModal, Heading, toast, useDataTable } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { sdk } from "../../lib/sdk"
import useTranslation from "../../lib/useTranslation"

interface Contact {
    id: string
    name: string
    email: string
    message: string
}
const contactTrans = useTranslation("contact")
const Contact = () => {
    const [data, setData] = useState<Contact[]>([])
    const [contactDetails, setContactDetails] = useState<Contact | null>(null)
    const [open, setOpen] = useState<boolean>(false)
    // const contactTrans = useTranslation("contact")
    const commonTrans = useTranslation("common")

    const handleView = (id: string) => {
        const [contactDetails] = data.filter(contact => contact.id === id)
        setContactDetails(contactDetails)
        setOpen(true)
    }
    const handleDelete = async (id: string) => {
        const response: any = await sdk.client.fetch(`/admin/contacts/${ id }`, { method: "DELETE" })
        if (!response.success) toast.error(contactTrans("failed_delete"))
        toast.success(contactTrans("delete_success"))
        setData(prev => prev.filter(contact => contact.id !== id))
        if (open) handleClose()
    }
    const handleClose = () => {
        setOpen(false)
        setContactDetails(null)
    }
    const columnHelper = createDataTableColumnHelper<Contact>()
    const columns = [
        columnHelper.accessor("name", {
            header: commonTrans("name")
        }),
        columnHelper.accessor("email", {
            header: commonTrans("email")
        }),
        columnHelper.action({
            actions: [
                {
                    label: commonTrans("read"),
                    icon: <Eye />,
                    onClick: (context) => handleView(context.row.original.id)
                },
                {
                    label: commonTrans("delete"),
                    icon: <Trash />,
                    onClick: (context) => handleDelete(context.row.original.id)
                }
            ]
        }),
    ]
    const table = useDataTable({
        columns,
        data,
        rowCount: data.length
    })
    useEffect(() => {
        ( async () => {
            const response:any = await sdk.client.fetch("/admin/contacts")
            if (response.success) setData(response.contacts)
            setContactDetails(response.contacts[0])
        })()
    }, [])
    return (
        <Container className="p-0">
            <FocusModal open={ open } onOpenChange={ handleClose }>
                <FocusModal.Content>
                    <FocusModal.Header>
                        <div className="flex items-center gap-3">
                            <FocusModal.Close asChild>
                                <Button variant="secondary" size="small">{commonTrans("close")}</Button>
                            </FocusModal.Close>
                            <Button variant="secondary" size="small" onClick={ () => handleDelete(contactDetails?.id || '') }>{commonTrans("delete")}</Button>
                        </div>
                    </FocusModal.Header>
                    <FocusModal.Body>
                        <div className="max-w-screen-md mx-auto px-4 py-8 space-y-4">
                            <h4 className="text-2xl mb-8">{contactTrans("details")}</h4>
                            <div className="bg-zinc-800 py-8 rounded-lg space-y-4">
                                <div className="flex justify-between items-center px-8">
                                    <span>{commonTrans("full_name")}:</span>
                                    <span>{ contactDetails?.name }</span>
                                </div>
                                <div className="flex justify-between items-center px-8">
                                    <span>{commonTrans("email")}:</span>
                                    <span>{ contactDetails?.email }</span>
                                </div>
                                <Divider />
                                <div className="px-8">
                                    <p className="whitespace-pre">{ contactDetails?.message }</p>
                                </div>
                            </div>
                        </div>
                    </FocusModal.Body>
                </FocusModal.Content>
            </FocusModal>
            <DataTable instance={ table }>
                <DataTable.Toolbar>
                    <Heading>{contactTrans("contacts")}</Heading>
                </DataTable.Toolbar>
                <DataTable.Table />
            </DataTable>
        </Container>
    )
}

export const config = defineRouteConfig({
    label: contactTrans("contacts"),
})

export default Contact