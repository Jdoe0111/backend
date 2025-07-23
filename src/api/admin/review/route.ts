import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { REVIEW_MODULE } from "../../../modules/review";
import ReviewModuleService from "../../../modules/review/service";

interface ReviewData {
  rating: number
  title: string
  content: string
  full_name: string
  email: string
}

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const ReviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    const reviews = await ReviewModuleService.listAndCountReviews({}, {
        order: {
            "created_at": "DESC"
        }
    })

    res.json({success: true, reviews })
}

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { body } = req
    const ReviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    const review = await ReviewModuleService.createReviews(body as ReviewData)

    res.json({success: true, review })
}