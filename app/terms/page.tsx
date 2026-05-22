import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function Terms() {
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
              Terms & Conditions
            </h1>

            <p className="text-lg text-foreground/70 leading-8">
              These Terms & Conditions govern access to and use of
              Janaparth Academy&apos;s website, learning platform,
              courses, and related services.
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
                1. Acceptance of Terms
              </h2>

              <p>
                By accessing or using Janaparth Academy,
                users agree to comply with these Terms & Conditions
                and all applicable policies associated with the platform.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                2. Platform Usage
              </h2>

              <p className="mb-4">
                Janaparth Academy provides digital learning resources
                including educational videos, PDF materials,
                preparation workflows, and related services.
              </p>

              <p>
                Users agree to use the platform responsibly
                and only for lawful educational purposes.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                3. User Accounts
              </h2>

              <p className="mb-4">
                Users may be required to create accounts
                to access certain platform features or learning resources.
              </p>

              <p>
                Users are responsible for maintaining confidentiality
                of account credentials and associated activity.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                4. Course Access
              </h2>

              <p>
                Access to learning content may vary depending
                on the type of course, program, or offering.
                Janaparth Academy reserves the right
                to modify or update platform content when necessary.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                5. Payments & Transactions
              </h2>

              <p className="mb-4">
                Certain courses or services may require payment
                through third-party payment service providers.
              </p>

              <p>
                Pricing, availability, and access terms
                may change periodically.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                6. Refunds & Cancellations
              </h2>

              <p>
                Refunds and cancellations are subject to
                the applicable Refund Policy available on the platform.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                7. Intellectual Property
              </h2>

              <p>
                Educational materials, videos, documents,
                platform branding, and related resources
                are owned by Janaparth Academy or associated creators.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                8. Restrictions
              </h2>

              <p className="mb-4">
                Users should not:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Share or distribute paid content without authorization
                </li>

                <li>
                  Attempt unauthorized access to platform systems
                </li>

                <li>
                  Misuse platform services or learning resources
                </li>

                <li>
                  Use the platform for unlawful activities
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                9. Disclaimer
              </h2>

              <p>
                Janaparth Academy provides educational guidance
                and learning resources intended to support preparation.
                Individual exam outcomes may vary based on
                multiple factors including personal effort and preparation.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                10. Limitation of Liability
              </h2>

              <p>
                Janaparth Academy shall not be responsible
                for indirect losses, interruptions,
                or issues arising from third-party services,
                internet availability, or external systems.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                11. Policy Updates
              </h2>

              <p>
                Janaparth Academy may update these Terms & Conditions
                periodically to reflect operational,
                platform-related, or legal changes.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                12. Governing Jurisdiction
              </h2>

              <p>
                These Terms & Conditions shall be governed
                by applicable laws of India.
              </p>

            </section>

            {/* Contact */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                13. Contact Information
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