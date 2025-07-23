import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk";
import { REVIEW_MODULE } from "../modules/review";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import ReviewModuleService from "../modules/review/service";

const step1 = createStep(
    "step-1",
    async (data, { container }) => {
        const { productId, ..._data } = data as { productId: string }
        const reviewModuleService: ReviewModuleService = container.resolve(REVIEW_MODULE)
        const review = await reviewModuleService.createReviews(_data)
        return new StepResponse({ review, productId })
    }
)

const step2 = createStep(
    "step-2",
    async ({ review, productId }, { container }) => {
        const link = container.resolve(ContainerRegistrationKeys.LINK)
        console.log(review, productId)
        await link.create({
            [Modules.PRODUCT]: { product_id: productId },
            "review": { review_id: review.id },
        })
        return new StepResponse({ review })
    }
)

const productReviewWorkflow = createWorkflow(
    "product-review-workflow",
    function (input) {
        //@ts-ignore
        const response = step1(input)
        //@ts-ignore
        const review = step2(response)

        return new WorkflowResponse({
            sucess: true,
            review,
        })
    }
)

export default productReviewWorkflow