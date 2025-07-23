import { Module } from "@medusajs/framework/utils";
import TranslationService from "./sevice";

export const TRANSLATION_MODULE = "translation"

export default Module(TRANSLATION_MODULE, {
    service: TranslationService,
})