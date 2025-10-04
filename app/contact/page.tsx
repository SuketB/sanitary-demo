import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight mb-4">Get in Touch</h1>
            <p className="text-base sm:text-lg text-muted-foreground text-pretty leading-relaxed">
              Ready to transform your space? Contact us today for inquiries and consultations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="p-6 sm:p-8 lg:p-10 hover:border-foreground/20 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-4 sm:mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 sm:w-10 sm:h-10 text-green-600"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif mb-2 sm:mb-3">WhatsApp</h2>
                <p className="text-sm text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                  Chat with us directly on WhatsApp for quick responses
                </p>
                <a
                  href="https://wa.me/918999999581?text=Hey%2C%20please%20send%20me%20the%20details%20of%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white">Open WhatsApp</Button>
                </a>
              </div>
            </Card>

            <Card className="p-6 sm:p-8 lg:p-10 hover:border-foreground/20 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 sm:mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif mb-2 sm:mb-3">Email</h2>
                <p className="text-sm text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                  Send us an email and we'll get back to you soon
                </p>
                <a href="mailto:sales@crownbath.in" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent"
                  >
                    Send Email
                  </Button>
                </a>
              </div>
            </Card>
          </div>

          <Card className="mt-6 sm:mt-8 p-6 sm:p-8 lg:p-10 bg-muted/30">
            <div className="text-center">
              <h3 className="text-lg sm:text-xl font-serif mb-3">Contact Information</h3>
              <div className="space-y-2 text-sm sm:text-base text-muted-foreground">
                <p>
                  <strong className="text-foreground">Phone:</strong>{" "}
                  <a href="tel:+918999999581" className="hover:text-foreground transition-colors">
                    +91 8999999581
                  </a>
                </p>
                <p>
                  <strong className="text-foreground">Email:</strong>{" "}
                  <a href="mailto:sales@crownbath.in" className="hover:text-foreground transition-colors">
                    sales@crownbath.in
                  </a>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
      <Footer />
    </main>
  )
}
