import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { SLIDE_MODULE } from "../../../../modules/slide"
import { Slide } from "../route"
import SlideModuleService from "../../../../modules/slide/service"

export const DELETE = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { slideId } = req.params
  const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
  await slidesService.deleteSlides(slideId)
  
  res.json({ success: true })
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { slideId } = req.params
  const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
  const slide = await slidesService.retrieveSlide(slideId)
  
  res.json({ success: true, slide })
}

export const PUT = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const { slideId } = req.params
  const data = req.body as Slide
  const slidesService: SlideModuleService = req.scope.resolve(SLIDE_MODULE)
  const slide = await slidesService.updateSlides({ id: slideId, ...data })

  res.json({ success: true, slide })
}