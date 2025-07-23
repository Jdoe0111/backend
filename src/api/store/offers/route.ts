import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { OFFER_MODULE } from "../../../modules/offer";
import OfferModuleService from "../../../modules/offer/service";

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
    const offers = await offersService.listOffers()
    
    res.json({ success: true, offers })
}