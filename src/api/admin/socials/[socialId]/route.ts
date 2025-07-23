import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { SOCIALS_MODULE } from "../../../../modules/socials"
import { Socials } from "../route"
import SocialsModuleService from "../../../../modules/socials/service"

export const DELETE = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { socialId } = req.params
    const socialsService: SocialsModuleService = req.scope.resolve(SOCIALS_MODULE)
    await socialsService.deleteSocials(socialId)
    
    res.json({ success: true })
}

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { socialId } = req.params
    const socialsService: SocialsModuleService = req.scope.resolve(SOCIALS_MODULE)
    const socials = await socialsService.retrieveSocials(socialId)
    
    res.json({ success: true, socials })
}

export const PUT = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const { socialId } = req.params
    const data = req.body as Socials
    const socialsService: SocialsModuleService = req.scope.resolve(SOCIALS_MODULE)
    const socials = await socialsService.updateSocials({id: socialId, ...data })
    
    res.json({ success: true, socials })
}