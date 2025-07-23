import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { OFFER_MODULE } from "../../../../modules/offer"
import { Offer } from "../route"
import OfferModuleService from "../../../../modules/offer/service"

export const DELETE = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { offerId } = req.params
  const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
  await offersService.deleteOffers(offerId)
  
  res.json({ success: true })
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { offerId } = req.params
  const data = req.body as Offer
  const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
  const offer = await offersService.retrieveOffer(offerId)

  res.json({ success: true, offer })
}

export const PUT = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { offerId } = req.params
  const data = req.body as Offer
  const offersService: OfferModuleService = req.scope.resolve(OFFER_MODULE)
  const offer = await offersService.updateOffers({ id: offerId, ...data })

  res.json({ success: true, offer })
}