import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Courses } from '@/components/courses'
import { Faculty } from '@/components/faculty'
import { Testimonials } from '@/components/testimonials'
import { FAQ } from '@/components/faq'
import { CTA } from '@/components/cta'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <WhyChooseUs />
      <Courses />
      <Faculty />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
