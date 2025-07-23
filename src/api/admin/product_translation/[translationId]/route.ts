import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils"
import { TRANSLATION_MODULE } from "../../../../modules/translation"
import TranslationService from "../../../../modules/translation/sevice"

export const DELETE = async (
    req: MedusaRequest,
    res: MedusaResponse,
) => {
    const link = req.scope.resolve(ContainerRegistrationKeys.LINK)
    const { product_id } = req.body as { product_id: string }
    const { translationId } = req.params
    const translationModuleService: TranslationService = req.scope.resolve(TRANSLATION_MODULE)
    await translationModuleService.deleteProductTranslations(translationId)
    await link.delete({
        [Modules.PRODUCT]: { product_id },
        "translation": { product_translation_id: translationId },
    })
    
    res.json({ success: true })
}

export const PUT = async (
    req: MedusaRequest,
    res: MedusaResponse,
) => {
    const data = req.body || {}
    const { translationId } = req.params
    const translationModuleService: TranslationService = req.scope.resolve(TRANSLATION_MODULE)
    const translation = await translationModuleService.updateProductTranslations({ id: translationId, ...data })
    
    res.json({ success: true, translation })
}