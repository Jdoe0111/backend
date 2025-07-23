import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import categoryTranslationWorkflow from "../../../workflows/category-translation"

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { body } = req || {}
    const { result } = await categoryTranslationWorkflow(req.scope).run({
        input: body
    })

    res.json(result)
}