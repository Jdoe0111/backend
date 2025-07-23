import OfferModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const OFFER_MODULE = "offerModuleService"

export default Module(OFFER_MODULE, {
  service: OfferModuleService,
})