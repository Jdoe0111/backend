import { AbstractNotificationProviderService } from "@medusajs/framework/utils"
import { Logger } from "@medusajs/medusa"
import React from "react"
import { CreateEmailOptions, Resend } from "resend"
import { ProviderSendNotificationDTO, ProviderSendNotificationResultsDTO } from "@medusajs/framework/types"
import { userSubscribedEmail } from "./emails/user-subscribed"
import { promotionCreatedEmail } from "./emails/promotion-created"
import { offerCreatedEmail } from "./emails/offer-created"

interface ResendOptions {
    api_key: string
    from: string
    html_templates?: Record<string, { subject?: string, content: string } >
}

interface InjectedDependencies {
    logger: Logger
}

enum Templates {
    USER_SUBSCRIBED = "user-subscribed",
    OFFER_CREATED = "offer-created",
    PROMOTION_CREATED = "promotion-created",
}

const templates: { [key in Templates]?: (props: unknown) => React.ReactNode } = {
    [Templates.USER_SUBSCRIBED]: userSubscribedEmail,
    [Templates.OFFER_CREATED]: offerCreatedEmail,
    [Templates.PROMOTION_CREATED]: promotionCreatedEmail,
}

class ResendNofiticationProviderService extends AbstractNotificationProviderService {
    static identifier: string = "notification-resend"
    private resendClient: Resend
    private options: ResendOptions
    private logger: Logger

    constructor({ logger }: InjectedDependencies, options: ResendOptions) {
        super()
        this.resendClient = new Resend(options.api_key)
        this.options = options
        this.logger = logger
    }

    getTemplate(template: Templates) {
        if (this.options.html_templates?.[template]) {
            return this.options.html_templates[template].content
        }
        const allowedTemplates = Object.keys(templates)

        if (!allowedTemplates.includes(template)) {
            return null
        }

        return templates[template]
    }

    getTemplateSubject(template: Templates) {
        if (this.options.html_templates?.[template]?.subject) {
            return this.options.html_templates[template].subject
        }

        switch(template) {
            case Templates.USER_SUBSCRIBED:
                return "Subscription";
            case Templates.OFFER_CREATED: 
                return "New Offer";
            case Templates.PROMOTION_CREATED: 
                return "New Promotion";
            default: "New Email";
        }
    }

    async send(
        notification: ProviderSendNotificationDTO
    ): Promise<ProviderSendNotificationResultsDTO> {
        const template = this.getTemplate(notification.template as Templates)
        if (!template) {
        this.logger.error(`Couldn't find an email template for ${notification.template}. The valid options are ${Object.values(Templates)}`)
            return {}
        }

        const commonOptions = {
            from: this.options.from,
            to: [notification.to],
            subject: this.getTemplateSubject(notification.template as Templates),
        }

        let emailOptions: CreateEmailOptions
        if (typeof template === "string") {
        emailOptions = {
            ...commonOptions,
            html: template,
        }
        } else {
        emailOptions = {
            ...commonOptions,
            react: template(notification.data),
        }
        }

        const { data, error } = await this.resendClient.emails.send(emailOptions)

        if (error || !data) {
        if (error) {
            this.logger.error("Failed to send email", error)
        } else {
            this.logger.error("Failed to send email: unknown error")
        }
        return {}
        }

        return { id: data.id }
    }
}

export default ResendNofiticationProviderService