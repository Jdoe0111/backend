import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { SLIDE_MODULE } from "../../../modules/slide";
import SlideModuleService from "../../../modules/slide/service";

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
    const slides = await slidesService.listSlides()
    
    res.json({ success: true, slides })
}