import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { SUBSCRIPTION_MODULE } from "../../../modules/subscription";
import SubscriptionModuleService from "../../../modules/subscription/service";
import { Modules } from "@medusajs/framework/utils";

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    try
    {
        const { body: { email = '' } } = req as { body: { email: string } }
        const subscriptionModuleService: SubscriptionModuleService = req.scope.resolve(SUBSCRIPTION_MODULE)
        await subscriptionModuleService.createSubscriptions({ email })

        const notificationModuleService = req.scope.resolve(Modules.NOTIFICATION)
        await notificationModuleService.createNotifications({
            to: email,
            channel: "email",
            template: "user-subscribed"
        })
        return res.json({ success: true })
    }
    catch (error)
    {
        return res.json({ success: false, error })
    }

    
}