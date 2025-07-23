import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import productTranslationWorkflow from "../../../workflows/product-translation"

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { body } = req || {}
    const { result } = await productTranslationWorkflow(req.scope).run({
        input: body
    })

    res.json(result)
}