import { defineLink } from "@medusajs/framework/utils";
import ProductModule from "@medusajs/medusa/product";
import translation from "../modules/translation";

export default defineLink(
    ProductModule.linkable.product,
    {
        linkable: translation.linkable.productTranslation,
        isList: true,
    }
)