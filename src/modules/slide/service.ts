import { MedusaService } from "@medusajs/framework/utils";
import Slide from "./models/slide";

class SlideModuleService extends MedusaService({
    Slide,
}){}

export default SlideModuleService