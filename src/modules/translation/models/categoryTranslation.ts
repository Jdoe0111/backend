import { model } from "@medusajs/framework/utils"

const categoryTranslation = model.define("categoryTranslation", {
    id: model.id().primaryKey(),
    locale: model.text(),
    title: model.text(),
    description: model.text().nullable(),
})

export default categoryTranslation