import { model } from "@medusajs/framework/utils"

const Review = model.define("Review", {
    id: model.id().primaryKey(),
    title: model.text(),
    content: model.text(),
    rating: model.number(),
    full_name: model.text(),
    email: model.text(),
    approved: model.boolean().default(false),
})

export default Review