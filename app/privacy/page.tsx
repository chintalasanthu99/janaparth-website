import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>

            <p className="text-lg text-foreground/70 leading-8">
              This Privacy Policy explains how Janaparth Academy collects,
              uses, and protects user information across our website,
              learning platform, and related services.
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
                1. Introduction
              </h2>

              <p>
                Janaparth Academy (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
                is committed to protecting user privacy and maintaining
                appropriate safeguards for personal information shared through
                our platform and services.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                2. Information We Collect
              </h2>

              <p className="mb-4">
                We may collect the following categories of information:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Name, email address, and contact information
                </li>

                <li>
                  Account and profile details provided by users
                </li>

                <li>
                  Learning activity and course usage information
                </li>

                <li>
                  Device, browser, and platform usage details
                </li>

                <li>
                  Payment-related information processed through third-party providers
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                3. How We Use Information
              </h2>

              <p className="mb-4">
                User information may be used for:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Providing learning services and platform access
                </li>

                <li>
                  Improving course delivery and user experience
                </li>

                <li>
                  Responding to support or platform-related queries
                </li>

                <li>
                  Sending important updates and service notifications
                </li>

                <li>
                  Maintaining platform security and operational integrity
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                4. Payments & Transactions
              </h2>

              <p>
                Payments on Janaparth Academy may be processed through
                trusted third-party payment service providers.
                We do not intentionally store sensitive card or banking details
                directly on our systems.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                5. Data Retention
              </h2>

              <p>
                We retain user information only for as long as necessary
                to provide services, comply with applicable obligations,
                resolve disputes, and improve platform functionality.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                6. Third-Party Services
              </h2>

              <p className="mb-4">
                Janaparth Academy may use third-party services and infrastructure
                providers for authentication, analytics, hosting,
                payment processing, and operational support.
              </p>

              <p>
                These third-party services may have independent privacy policies
                and terms.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                7. Cookies & Usage Tracking
              </h2>

              <p>
                We may use cookies and related technologies to improve
                platform functionality, enhance user experience,
                and understand general usage behavior.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                8. Security
              </h2>

              <p>
                We implement appropriate security practices intended
                to protect platform information and user data.
                However, no online service can guarantee absolute security.
              </p>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                9. User Rights
              </h2>

              <p className="mb-4">
                Users may contact us regarding:
              </p>

              <ul className="list-disc pl-6 space-y-2">

                <li>
                  Access to their information
                </li>

                <li>
                  Correction of inaccurate information
                </li>

                <li>
                  Account-related concerns
                </li>

                <li>
                  Privacy or data-related requests
                </li>

              </ul>

            </section>

            {/* Section */}
            <section>

              <h2 className="text-2xl font-bold mb-4">
                10. Contact Information
              </h2>

              <p className="mb-4">
                For privacy-related concerns or platform support,
                users may contact:
              </p>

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

            {/* Footer Note */}
            <section className="pt-8 border-t border-border">

              <p className="text-sm text-foreground/60 leading-7">
                Janaparth Academy may update this Privacy Policy periodically
                to reflect operational, legal, or platform-related changes.
                Continued use of the platform indicates acceptance of the updated policy.
              </p>

            </section>

          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}