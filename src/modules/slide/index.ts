import { Module } from "@medusajs/framework/utils"
import SlideModuleService from "./service"

export const SLIDE_MODULE = "slide"

export default Module(SLIDE_MODULE, {
    service: SlideModuleService
})