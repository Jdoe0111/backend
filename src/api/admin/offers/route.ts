import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { OFFER_MODULE } from "../../../modules/offer";
import { Modules } from "@medusajs/framework/utils";
import OfferModuleService from "../../../modules/offer/service";

export interface Offer {
    title: string
    price: string
    image: string
}

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const data = req.body as Offer
    const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
    const notificationsModuleService = req.scope.resolve(Modules.NOTIFICATION)
    const offer = await offersService.createOffers(data)
    notificationsModuleService.createNotifications([
        {
            to: "pearcexe@gmail.com",
            template: "sth",
            channel: "email"
        }
    ])

    res.json({ success: true, offer })
}

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
    const offers = await offersService.listOffers()

    res.json({ success: true, offers })
}