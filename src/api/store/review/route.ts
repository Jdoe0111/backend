import { MedusaRequest, MedusaResponse } from "@medusajs/framework";
import { REVIEW_MODULE } from "../../../modules/review";
import productReviewWorkflow from "../../../workflows/product-review";
import ReviewModuleService from "../../../modules/review/service";

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const ReviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    const reviews = await ReviewModuleService.listAndCountReviews({
        approved: true,
    }, {
        order: {
            "created_at": "DESC"
        }
    })

    res.json({success: true, reviews })
}

// export const POST = async (
//     req: MedusaRequest,
//     res: MedusaResponse
// ) => {
//     const { body } = req
//     const ReviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
//     const review = await ReviewModuleService.createReviews(body)

//     res.json({success: true, review })
// }

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { body } = req || {}
    const { result } = await productReviewWorkflow(req.scope).run({
        input: body
    })

    res.json({ success: true, result })
}