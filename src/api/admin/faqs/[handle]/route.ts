import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { FAQ_MODULE } from "../../../../modules/faq"
import { FAQ } from "../route"
import FAQModuleService from "../../../../modules/faq/service"

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const faqModuleService: FAQModuleService = req.scope.resolve(FAQ_MODULE)
    const faq = await faqModuleService.retrieveFaq(handle)

    res.json({ success: true, faq })
}

export const PUT = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const data = req.body as FAQ
    const faqModuleService: FAQModuleService = req.scope.resolve(FAQ_MODULE)
    const faq = await faqModuleService.updateFaqs({ id: handle, ...data })

    res.json({ success: true, faq })
}

export const DELETE = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const faqModuleService: FAQModuleService = req.scope.resolve(FAQ_MODULE)
    await faqModuleService.deleteFaqs(handle)

    res.json({ success: true })
}