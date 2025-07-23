import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { BRAND_MODULE } from "../../../../modules/brand"
import { Brand } from "../route"
import BrandModuleService from "../../../../modules/brand/service"

export const DELETE = async (
  req: MedusaRequest<{title: string, image: string}>,
  res: MedusaResponse
) => {
  const { brandId } = req.params
  const brandsService: BrandModuleService = req.scope.resolve(BRAND_MODULE)
  await brandsService.deleteBrands(brandId)
  
  res.json({ success: true })
}

export const GET = async (
  req: MedusaRequest<{title: string, image: string}>,
  res: MedusaResponse
) => {
  const { brandId } = req.params
  const brandsService: BrandModuleService = req.scope.resolve(BRAND_MODULE)
  const brand = await brandsService.retrieveBrand(brandId)

  res.json({ success: true, brand })
}

export const PUT = async (
  req: MedusaRequest<{title: string, image: string}>,
  res: MedusaResponse
) => {
  const { brandId } = req.params
  const data = req.body as Brand
  const brandsService: BrandModuleService = req.scope.resolve(BRAND_MODULE)
  const brand = await brandsService.updateBrands({ id: brandId, ...data })

  res.json({ success: true, brand })
}