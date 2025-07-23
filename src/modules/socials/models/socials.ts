import { model } from "@medusajs/framework/utils";

const Socials = model.define("socials", {
    id: model.id().primaryKey(),
    name: model.text(),
    value: model.text().default(""),
    url: model.text().default(""),
    icon: model.text().default(""),
})

export default Socials