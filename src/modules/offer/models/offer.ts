import { model } from "@medusajs/framework/utils"

const Offer = model.define("offer", {
  id: model.id().primaryKey(),
  title: model.text(),
  price: model.text(),
  image: model.text(),
})

export default Offer