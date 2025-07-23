import { model } from "@medusajs/framework/utils"

const Slide = model.define("slide", {
    id: model.id().primaryKey(),
    title: model.text(),
    description: model.text(),
    image: model.text(),
})

export default Slide