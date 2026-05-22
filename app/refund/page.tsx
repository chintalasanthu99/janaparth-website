import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function RefundPolicy() {
  return (
    <>
      <Header />

      <main className="py-20 md:py-28 bg-background">

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-14">

            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
              Legal & Compliance
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Refund & Cancellation Policy
            </h1>

            <p className="text-lg text-foreground/70 leading-8">
              This Refund & Cancellation Policy explains how refunds,
              cancellations, and course access are handled on Janaparth Academy.
            </p>

            <p className="text-sm text-foreground/60 mt-6">
              Effective Date: January 1, 2026
            </p>

          </div>

          {/* Content */}
          <div className="space-y-10 text-foreground/80 leading-8">

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                1. Digital Learning Products
              </h2>

              <p>
                Janaparth Academy primarily provides access to digital learning
                products including video courses, PDF materials,
                and related educational resources.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                2. Refund Eligibility
              </h2>

              <p className="mb-4">
                Refund requests may be considered under reasonable circumstances,
                including:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Duplicate payment transactions
                </li>

                <li>
                  Technical issues preventing course access
                </li>

                <li>
                  Incorrect purchases reported within a reasonable period
                </li>

                <li>
                  Exceptional cases reviewed by the support team
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                3. Non-Refundable Situations
              </h2>

              <p className="mb-4">
                Refunds may not be provided in situations including:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Significant consumption of course materials
                </li>

                <li>
                  Violation of platform terms or misuse
                </li>

                <li>
                  Requests made long after course access was granted
                </li>

                <li>
                  Issues unrelated to platform functionality
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                4. Refund Request Process
              </h2>

              <p className="mb-4">
                Users requesting refunds should contact the support team with:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Registered email address
                </li>

                <li>
                  Payment or order details
                </li>

                <li>
                  Description of the issue
                </li>

              </ul>

              <p className="mt-4">
                Refund-related requests can be sent to:
              </p>

              <p className="font-semibold text-primary mt-2">
                janaparthofficial@gmail.com
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                5. Course Access After Refund
              </h2>

              <p>
                If a refund is approved and processed,
                access to associated digital learning resources
                may be limited or revoked.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                6. Cancellation
              </h2>

              <p>
                Users may discontinue use of the platform at any time.
                Cancellation of future services or programs,
                if applicable, may depend on the type of enrollment
                or offering.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                7. Payment Processing
              </h2>

              <p>
                Payments on Janaparth Academy may be processed through
                trusted third-party payment service providers.
                Refund timelines may vary depending on banking
                and payment provider systems.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                8. Policy Updates
              </h2>

              <p>
                Janaparth Academy reserves the right to update
                or modify this policy when necessary
                for operational, legal, or platform-related reasons.
              </p>

            </section>

            {/* Contact */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                9. Contact Information
              </h2>

              <div className="bg-muted rounded-2xl p-6 border border-border">

                <div className="space-y-2 text-sm">

                  <p>
                    <strong>Platform:</strong> Janaparth Academy
                  </p>

                  <p>
                    <strong>Website:</strong> https://janaparth.in
                  </p>

                  <p>
                    <strong>Email:</strong> janaparthofficial@gmail.com
                  </p>

                  <p>
                    <strong>Location:</strong> Vijayawada, India
                  </p>

                </div>

              </div>

            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}