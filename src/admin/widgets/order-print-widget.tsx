import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Container, FocusModal } from "@medusajs/ui"
import { Header } from "../components/header"
import useTranslation from "../lib/useTranslation"
import { useState } from "react"
import OrderSummary from "../components/order-summary"

const OrderPrintWidget = ({ data }) => {
    const printTrans = useTranslation("print")
    const [open, setOpen] = useState(false)
    console.log(data)
    return (
        <Container className="p-0">
            <div className="felx items-center">
                <Header 
                    title={printTrans("print_label")}
                    actions={[
                        {
                            type: "button",
                            props: {
                                children: printTrans("print"),
                                onClick: () => setOpen(true)
                            }
                        }
                    ]}
                />
            </div>
            <FocusModal open={ open } onOpenChange={ setOpen }>
                <FocusModal.Content>
                    <FocusModal.Body>
                        <div className="h-full flex justify-center items-center">
                            <OrderSummary data={ data } />
                        </div>
                    </FocusModal.Body>
                </FocusModal.Content>
            </FocusModal>
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "order.details.side.before"
})

export default OrderPrintWidget