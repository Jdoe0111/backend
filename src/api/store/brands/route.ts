import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { BRAND_MODULE } from "../../../modules/brand";

// export const GET = async (
//     req: MedusaRequest,
//     res: MedusaResponse
// ) => {
//     const brandsService = req.scope.resolve(BRAND_MODULE)
//     const brands = await brandsService.listBrands()
    
//     res.json({ success: true, brands })
// }

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  
  const { data: brands } = await query.graph({
    entity: "brand",
    fields: ["*", "products.*"],
  })

  res.json({ success: true, brands })
}