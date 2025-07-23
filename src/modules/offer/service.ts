import { MedusaService } from "@medusajs/framework/utils"
import Offer from "./models/offer"

class OfferModuleService extends MedusaService({
  Offer,
}){
}

export default OfferModuleService