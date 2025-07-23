import { model } from "@medusajs/framework/utils";

const Contact = model.define("contact", {
    id: model.id().primaryKey(),
    name: model.text(),
    email: model.text(),
    message: model.text()
})

export default Contact