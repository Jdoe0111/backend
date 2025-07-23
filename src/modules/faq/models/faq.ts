import { model } from "@medusajs/framework/utils"

const faq = model.define("faq", {
    id: model.id().primaryKey(),
    question: model.text(),
    answer: model.text(),
    question_en: model.text(),
    answer_en: model.text(),
    question_ar: model.text(),
    answer_ar: model.text(),
})

export default faq