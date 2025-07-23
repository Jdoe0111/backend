import { MedusaService } from "@medusajs/framework/utils";
import faq from "./models/faq";

class FAQModuleService extends MedusaService({
    faq
}){}

export default FAQModuleService