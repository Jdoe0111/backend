import { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import SubscriptionModuleService from "../modules/subscription/service"
import { SUBSCRIPTION_MODULE } from "../modules/subscription"
import { Modules } from "@medusajs/framework/utils"

const productCollectionUpdateHandler = async ({ event, container }: SubscriberArgs) => {
    // Notify subscribers
    const subscriptionModuleService: SubscriptionModuleService = container.resolve(SUBSCRIPTION_MODULE)
    const notificationModuleService = container.resolve(Modules.NOTIFICATION)
    const subscribers = await subscriptionModuleService.listSubscriptions()
    console.log(event)
    for (let { email } of subscribers) {
        await notificationModuleService.createNotifications({
            to: email,
            channel: "email",
            template: "promotion-created"
        })
    }
}

export const config: SubscriberConfig = {
    event: "product.updated"
}
export default productCollectionUpdateHandler