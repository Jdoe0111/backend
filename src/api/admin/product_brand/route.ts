import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const link = req.scope.resolve(ContainerRegistrationKeys.LINK)
    const { product_id, brand_id } = req.body as { product_id: string, brand_id: string }

    await link.delete({
        [Modules.PRODUCT]: { product_id },
    })

    const data = await link.create({
        [Modules.PRODUCT]: { product_id: product_id },
        "brand": { brand_id: brand_id }
    })
    res.json({ success: true, data })
}