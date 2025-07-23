import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { FAQ_MODULE } from "../../../modules/faq";
import FAQModuleService from "../../../modules/faq/service";

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const faqModuleService: FAQModuleService = req.scope.resolve(FAQ_MODULE)
    const faqs = await faqModuleService.listFaqs({}, {
        order: {
            created_at: "DESC"
        }
    })

    res.json({ success: true, faqs })
}