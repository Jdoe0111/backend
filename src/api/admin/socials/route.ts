import { MedusaRequest, MedusaResponse } from "@medusajs/framework"
import { SOCIALS_MODULE } from "../../../modules/socials"
import SocialsModuleService from "../../../modules/socials/service"

export interface Socials {
    [key:string]: string
}

export const POST = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const data = req.body as Socials[]
    const socialsService: SocialsModuleService = req.scope.resolve(SOCIALS_MODULE)
    const socials = await socialsService.createSocials(data)
    
    res.json({ success: true, socials })
}

export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
) => {
    const socialsService: SocialsModuleService = req.scope.resolve(SOCIALS_MODULE)
    const socials = await socialsService.listSocials()
    
    res.json({ success: true, socials })
}