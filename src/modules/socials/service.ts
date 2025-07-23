import { MedusaService } from "@medusajs/framework/utils";
import Socials from "./models/socials";

class SocialsModuleService extends MedusaService({
    Socials,
}){}

export default SocialsModuleService