import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Badge, Button, Container, FocusModal, Table } from "@medusajs/ui"
import { useEffect, useState } from "react"
import { Header } from "../components/header"
import { sdk } from "../lib/sdk"
import { ActionMenu } from "../components/action-menu"
import { Check, Envelope, Eye, Trash, User } from "@medusajs/icons"
import useTranslation from "../lib/useTranslation"

const generateStars = (rating: number) => {
    return (
        <div className="flex space-x-1 rtl:space-x-reverse">
            {
                Array.from({ length: 5 }, (_, index) => 
                    rating >= index + 1 ?
                    <svg key={ index } className="h-4 w-4 text-gray-500" viewBox="0 0 16 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.60634 0.222137L9.9015 5.05428L15.207 5.74405L11.32 9.41969L12.3037 14.6787L7.60634 12.1177L2.90943 14.6787L3.89313 9.41969L0.00619507 5.74405L5.31165 5.05428L7.60634 0.222137Z"/>
                    </svg> :
                    <svg key={ index } className="h-4 w-4 text-gray-500" viewBox="0 0 16 15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M7.60634 0.222137L9.9015 5.05428L15.207 5.74405L11.32 9.41969L12.3037 14.6787L7.60634 12.1177L2.90943 14.6787L3.89313 9.41969L0.00619507 5.74405L5.31165 5.05428L7.60634 0.222137ZM7.60634 2.41118L6.15966 5.45716C6.02302 5.74546 5.7488 5.94455 5.43232 5.98587L2.08818 6.42021L4.5383 8.73744C4.77026 8.95672 4.87497 9.27883 4.81627 9.59249L4.19599 12.9075L7.15698 11.2932C7.4373 11.1406 7.77585 11.1406 8.05617 11.2932L11.0172 12.9075L10.3969 9.59249C10.3382 9.27883 10.4429 8.95672 10.6749 8.73744L13.125 6.42021L9.78036 5.98587C9.46388 5.94455 9.19013 5.74546 9.05302 5.45716L7.60634 2.41118Z"/>
                    </svg>
                )
            }
        </div>
    )
}

const ProductReviewWidget = ({ data: product }) => {
    const [reviews, setReviews] = useState([])
    const [review, setReview] = useState({})
    const [isOpen, setIsOpen] = useState(false)
    const [currentPage, setCurrentPage] = useState(0)
    const pageSize = 10
    const pageCount = Math.ceil(reviews.length / pageSize)
    const canNextPage = currentPage < pageCount - 1
    const canPrevPage = currentPage - 1 >= 0
    const productsTrans = useTranslation("products")
    const reviewTrans = useTranslation("review")
    const commonTrans = useTranslation("common")

    const nextPage = () => {
        if (canNextPage) setCurrentPage(currentPage + 1)
    }
    const previousPage = () => {
        if (canPrevPage) setCurrentPage(currentPage - 1)
    }
    const currentReviews = () => {
        const offset = currentPage * pageSize
        const limit = Math.min(offset + pageSize, reviews.length)

        return reviews.slice(offset, limit)
    }
    
    const handleApprove = async (id: string) => {
        const response = await sdk.client.fetch(`/admin/review/${ id }`, {
            method: "PUT",
            body: { approved: true },
        })
        if (response.success) {
            setReviews(prev => prev.map(review => review.id === id ? response.review : review))
            if (review.id === id) setReview(response.review)
        }
    }
    const handleDelet = async (id: string) => {
        const response = await sdk.client.fetch(`/admin/review/${ id }`, {
            method: "DELETE",
        })
        if (response.success) setReviews(prev => prev.filter(review => review.id !== id))
        if (review.id === id) {
            setIsOpen(false)
            setReview({})
        }
    }
    const handleView = async (id: string) => {
        const [ review ] = reviews.filter(review => review.id === id)
        setReview(review)
        setIsOpen(true)
    }
    useEffect(() => {
        ( async () => {
            const { product: { reviews } } = await sdk.admin.product.retrieve(product.id, {
                fields: "*reviews, *reviews.*"
            })
            if (reviews) setReviews(reviews)
        })()
    }, [])
    return (
        <Container className="p-0">
            <Header
                title={ productsTrans("reviews") }
            />
            <FocusModal open={ isOpen } onOpenChange={ setIsOpen }>
                <FocusModal.Content>
                    <FocusModal.Header>
                        <div className="space-x-2 rtl:space-x-reverse">
                            <FocusModal.Close asChild>
                                <Button size="small" variant="secondary">{ commonTrans("close") }</Button>
                            </FocusModal.Close>
                            <Button size="small" variant="danger" onClick={ () => handleDelet(review.id) }>{ commonTrans("delete") }</Button>
                            <Button size="small" disabled={ review.approved } variant="secondary" onClick={ () => handleApprove(review.id) }>{ commonTrans("approve") }</Button>
                        </div>
                    </FocusModal.Header>
                    <FocusModal.Body>
                        <div className="max-w-screen-md mx-auto px-4 py-8 space-y-4">
                            <h4 className="text-2xl mb-8">{ reviewTrans("title") }</h4>
                            <div className="bg-zinc-800 p-8 rounded-lg space-y-4">
                                <div className="flex justify-between items-center">
                                    <h5 className="text-xl mb-4">{ review.title }</h5>
                                    {
                                        review.approved ?
                                        <Badge size="small" color="green">{ commonTrans("approved") }</Badge> :
                                        <Badge size="small" color="orange">{ commonTrans("pending") }</Badge>
                                    }
                                </div>
                                <div className="flex justify-between text-sm">
                                    <div>
                                        <span className="flex items-center gap-2">
                                            <User /> { review.full_name }
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Envelope /> { review.email }
                                        </span>
                                    </div>
                                    <span>{ new Date(review.created_at).toLocaleDateString('fr-FR').replaceAll('/', '-') }</span>
                                </div>
                                <div>{ generateStars(review.rating) }</div>
                                <p className="whitespace-pre">
                                    { review.content }
                                </p>
                            </div>
                        </div>
                    </FocusModal.Body>
                </FocusModal.Content>
            </FocusModal>
            <Table>
                <Table.Header>
                    <Table.Row>
                        <Table.HeaderCell>{ commonTrans("name") }</Table.HeaderCell>
                        <Table.HeaderCell>{ commonTrans("email") }</Table.HeaderCell>
                        <Table.HeaderCell>{ commonTrans("rating") }</Table.HeaderCell>
                        <Table.HeaderCell>{ commonTrans("status") }</Table.HeaderCell>
                        <Table.HeaderCell>{ commonTrans("action") }</Table.HeaderCell>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {
                        currentReviews().map(review =>
                            <Table.Row key={ review.id }>
                                <Table.Cell>{ review.full_name }</Table.Cell>
                                <Table.Cell>{ review.email }</Table.Cell>
                                <Table.Cell className="flex space-x-1 rtl:space-x-reverse items-center">
                                    { generateStars(review.rating) }
                                </Table.Cell>
                                <Table.Cell>
                                    {
                                        review.approved ?
                                        <Badge size="xsmall" color="green">{ commonTrans("approved") }</Badge> :
                                        <Badge size="xsmall" color="orange">{ commonTrans("pending") }</Badge>
                                    }
                                </Table.Cell>
                                <Table.Cell>
                                    <ActionMenu 
                                        groups={[
                                            {
                                                actions: [
                                                    {
                                                        icon: <Eye />,
                                                        label: commonTrans("view"),
                                                        onClick: () => handleView(review.id),
                                                    },
                                                    {
                                                        icon: <Check />,
                                                        label: commonTrans("approve"),
                                                        onClick: () => handleApprove(review.id),
                                                        disabled: review.approved
                                                    },
                                                    {
                                                        icon: <Trash />,
                                                        label: commonTrans("delete"),
                                                        onClick: () => handleDelet(review.id)
                                                    }
                                                ]
                                            }
                                        ]}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        )
                    }
                </Table.Body>
            </Table>
            <Table.Pagination 
                count={ reviews.length}
                pageSize={ pageSize }
                pageIndex={ currentPage }
                pageCount={ reviews.length }
                canNextPage={ canNextPage }
                canPreviousPage={ canPrevPage }
                nextPage={ nextPage }
                previousPage={ previousPage }
            />
        </Container>
    )
}

export const config = defineWidgetConfig({
    zone: "product.details.after"
})

export default ProductReviewWidget