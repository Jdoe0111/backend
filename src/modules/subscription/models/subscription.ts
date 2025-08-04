import { model } from "@medusajs/framework/utils";

const Subscription = model.define('subscription', {
    id: model.id().primaryKey(),
    email: model.text().unique(),
})

export default Subscription