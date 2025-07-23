import {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { BRAND_MODULE } from "../../../modules/brand"
import { ContainerRegistrationKeys, Module, Modules } from "@medusajs/framework/utils"
import BrandModuleService from "../../../modules/brand/service"

export interface Brand {
  title: string
  image: string
}

export const POST = async (
  req: MedusaRequest<{title: string, image: string}>,
  res: MedusaResponse
) => {
  const data = req.body as Brand
  const brandsService: BrandModuleService = req.scope.resolve(BRAND_MODULE)
  const brand = await brandsService.createBrands(data)

  res.json({ success: true, brand })
}

// export const GET = async (
//   req: MedusaRequest<{title: string, image: string}>,
//   res: MedusaResponse
// ) => {
//   const brandsService: BrandModuleService = req.scope.resolve(BRAND_MODULE)
//   const brands = await brandsService.listBrands()

//   res.json({ success: true, brands })
// }

export const GET = async (
  req: MedusaRequest<{title: string, image: string}>,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  
  const { data: brands } = await query.graph({
    entity: "brand",
    fields: ["*", "products.*"],
  })

  res.json({ success: true, brands })
}