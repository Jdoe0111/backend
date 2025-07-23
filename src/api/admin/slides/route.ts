import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { SLIDE_MODULE } from "../../../modules/slide";
import SlideModuleService from "../../../modules/slide/service";

export interface Slide {
    title: string
    description: string
    image: string
}

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const data = req.body as Slide
    const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
    const slide = await slidesService.createSlides(data)

    res.json({ success: true, slide })
}

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
    const slides = await slidesService.listSlides()

    res.json({ success: true, slides })
}