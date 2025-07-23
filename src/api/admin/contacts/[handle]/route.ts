import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { CONTACT_MODULE } from "../../../../modules/contact"
import ContactModuleService from "../../../../modules/contact/service"

export const DELETE = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const contactModuleService: ContactModuleService = req.scope.resolve(CONTACT_MODULE)
    await contactModuleService.deleteContacts(handle)

    res.json({ success: true })
}