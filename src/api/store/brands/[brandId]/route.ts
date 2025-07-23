import { MedusaRequest, MedusaResponse } from "@medusajs/framework"

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const query = req.scope.resolve("query")
  const { brandId } = req.params
  const { data: brand } = await query.graph({
    entity: "brand",
    fields: ["*", "products.*", "products.variants.*", "products.variants.calculated_price.*","products.categories.*"],
    filters: {
        id: brandId
    }
  })

  res.json({ success: true, brand })
}

