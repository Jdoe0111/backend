import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk";
import OfferModuleService from "../modules/offer/service";
import { OFFER_MODULE } from "../modules/offer";
import { emitEventStep } from "@medusajs/medusa/core-flows";

export interface Offer {
    title: string
    price: string
    image: string
}

const step1 = createStep(
    "step-1",
    async (data: Offer, { container }) => {
        const offersService: OfferModuleService = container.resolve(OFFER_MODULE)
        const offer = await offersService.createOffers(data)

        return new StepResponse({ offer })
    }
)

const offerWorkflow = createWorkflow(
    "offerWorkflow",
    function (input) {
        //@ts-ignore
        const { offer } = step1(input)
        emitEventStep({
            eventName: "offer.created",
            data: { offer }
        })

        return new WorkflowResponse({ success: true, offer })
    }
)


export default offerWorkflow