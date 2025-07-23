import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { REVIEW_MODULE } from "../../../../modules/review"
import ReviewModuleService from "../../../../modules/review/service"

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const reviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    const review = await reviewModuleService.retrieveReview(handle)

    res.json({ success: true, review })
}

export const PUT = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const { body: data } = req
    const reviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    const review = await reviewModuleService.updateReviews({ id: handle, ...data as Record<string, any> })

    res.json({ success: true, review })
}

export const DELETE = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { handle } = req.params
    const reviewModuleService: ReviewModuleService = req.scope.resolve(REVIEW_MODULE)
    await reviewModuleService.deleteReviews(handle)

    res.json({ success: true })
}