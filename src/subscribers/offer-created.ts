import { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import SubscriptionModuleService from "../modules/subscription/service"
import { SUBSCRIPTION_MODULE } from "../modules/subscription"
import { Modules } from "@medusajs/framework/utils"

const orderCreatedHandler = async ({ event: { data }, container }: SubscriberArgs) => {
    // Notify subscribers
    const subscriptionModuleService: SubscriptionModuleService = container.resolve(SUBSCRIPTION_MODULE)
    const notificationModuleService = container.resolve(Modules.NOTIFICATION)
    const subscribers = await subscriptionModuleService.listSubscriptions()

    for (let { email } of subscribers) {
        await notificationModuleService.createNotifications({
            to: email,
            channel: "email",
            template: "offer-created"
        })
    }
}

export const config: SubscriberConfig = {
    event: "offer.created"
}

export default orderCreatedHandler