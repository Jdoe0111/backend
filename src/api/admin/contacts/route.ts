import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { CONTACT_MODULE } from "../../../modules/contact";
import ContactModuleService from "../../../modules/contact/service";

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const contactModuleService: ContactModuleService = req.scope.resolve(CONTACT_MODULE)
    const contacts = await contactModuleService.listContacts()
    
    res.json({ success: true, contacts})
}