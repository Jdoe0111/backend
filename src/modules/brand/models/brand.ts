import { model } from "@medusajs/framework/utils"

const Brand = model.define("brand", {
  id: model.id().primaryKey(),
  title: model.text(),
  image: model.text(),
})

export default Brand