import { model } from "@medusajs/framework/utils"

const Offer = model.define("offer", {
  id: model.id().primaryKey(),
  title: model.text(),
  title_ar: model.text().nullable(),
  title_en: model.text().nullable(),
  price: model.text(),
  image: model.text(),
})

export default Offer