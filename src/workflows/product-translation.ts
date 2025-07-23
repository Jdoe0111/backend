import { createStep, createWorkflow, StepResponse, WorkflowResponse } from "@medusajs/framework/workflows-sdk";
import { TRANSLATION_MODULE } from "../modules/translation";
import { ContainerRegistrationKeys, Modules } from "@medusajs/framework/utils";
import TranslationService from "../modules/translation/sevice";

const step1 = createStep(
    "step-1",
    async (data, { container }) => {
        const { productId, ..._data } = data as { productId: string }
        const translationModuleService: TranslationService = container.resolve(TRANSLATION_MODULE)
        const translation = await translationModuleService.createProductTranslations(_data)
        return new StepResponse({ translation, productId })
    }
)

const step2 = createStep(
    "step-2",
    async ({ translation, productId }, { container }) => {
        const link = container.resolve(ContainerRegistrationKeys.LINK)
        await link.create({
            [Modules.PRODUCT]: { product_id: productId },
            "translation": { product_translation_id: translation.id },
        })
        return new StepResponse(translation)
    }
)

const productTranslationWorkflow = createWorkflow(
    "product-review-workflow",
    function (input) {
        //@ts-ignore
        const response = step1(input)
        //@ts-ignore
        const translation = step2(response)

        return new WorkflowResponse({
            success: true,
            translation,
        })
    }
)

export default productTranslationWorkflow