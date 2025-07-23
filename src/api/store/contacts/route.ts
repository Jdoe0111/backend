import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { CONTACT_MODULE } from "../../../modules/contact";
import ContactModuleService from "../../../modules/contact/service";

interface Contact {
    name: string
    email: string
    message: string
}

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    try {
        const data = req.body as Contact
        console.log(data)
        const contactModuleService: ContactModuleService = req.scope.resolve(CONTACT_MODULE)
        const contact = await contactModuleService.createContacts(data)
    
        return res.json({ success: true })
    } catch (error) {
        return res.json({ success: false, error })
    }
}