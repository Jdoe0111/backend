import {
    Body,
    Container,
    Head,
    Heading,
    Html,
    Preview,
    Tailwind,
} from "@react-email/components"

function PromotionCreatedEmailComponent() {
  return (
    <Tailwind>
      <Html className="font-sans bg-gray-100">
        <Head />
        <Preview>New Promotion</Preview>
        <Body className="bg-white my-10 mx-auto w-full max-w-2xl">
          <Container className="p-6">
            <Heading className="text-2xl font-bold text-center text-gray-800">
                Thank you for subscribing with us.
            </Heading>
          </Container>
        </Body>
      </Html>
    </Tailwind >
  )
}

export const promotionCreatedEmail = () => (
  <PromotionCreatedEmailComponent />
)