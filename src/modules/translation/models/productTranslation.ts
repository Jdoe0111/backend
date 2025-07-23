import { model } from "@medusajs/framework/utils"

const productTranslation = model.define("productTranslation", {
    id: model.id().primaryKey(),
    locale: model.text(),
    title: model.text(),
    subtitle: model.text().nullable(),
    description: model.text(),
})

export default productTranslation