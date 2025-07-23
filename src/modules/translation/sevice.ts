import { MedusaService } from "@medusajs/framework/utils"
import productTranslation from "./models/productTranslation"
import categoryTranslation from "./models/categoryTranslation"

class TranslationService extends MedusaService({
    productTranslation,
    categoryTranslation,
}){}

export default TranslationService