'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    id: 1,
    question: 'What exams are covered in your courses?',
    answer: 'We offer comprehensive programs for APPSC (Prelims & Mains), UPSC IAS, SSC CGL, RRB NTPC, and RRB Group-D. Each course is designed with specific exam patterns and requirements in mind.',
  },
  {
    id: 2,
    question: 'Is the content available in Telugu?',
    answer: 'Yes! All our courses are available in both Telugu and English. You can choose your preferred language while enrolling. Our faculty explains concepts in Telugu medium for better understanding.',
  },
  {
    id: 3,
    question: 'Can I download courses for offline viewing?',
    answer: 'Absolutely! You can download all video lectures for offline viewing. Once downloaded, you can access the content anytime, anywhere without internet. This feature is available across our mobile app and web platform.',
  },
  {
    id: 4,
    question: 'What is your refund policy?',
    answer: 'We offer a 7-day full refund if you haven\'t accessed more than 20% of the course content. After that, courses are non-refundable as per our terms. Refunds are processed within 7-10 business days.',
  },
  {
    id: 5,
    question: 'How do doubt sessions work?',
    answer: 'Submit your doubts anytime through our app or website. Our mentors respond within 2 hours during business hours. You get detailed explanations through text, voice, or video based on the complexity of the doubt.',
  },
  {
    id: 6,
    question: 'Is there a lifetime access guarantee?',
    answer: 'Yes! Once you enroll in a course, you get lifetime access to all materials including updates. This access is valid as long as Janaparth Academy remains operational. You can revisit the course anytime to refresh concepts.',
  },
  {
    id: 7,
    question: 'How many mock tests are included?',
    answer: 'Each course includes 50-100+ full-length mock tests designed exactly like official exams. You get detailed performance analytics, topic-wise breakdowns, and comparisons with other students.',
  },
  {
    id: 8,
    question: 'Can I upgrade my course plan later?',
    answer: 'Yes, you can upgrade from a basic plan to a premium plan anytime. The price difference will be adjusted, and you\'ll get immediate access to additional premium features and content.',
  },
]

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-foreground/70">
            Find answers to common questions about our courses and services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors duration-200"
              >
                <span className="text-left font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-foreground/60 flex-shrink-0 transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 border-t border-border bg-muted/20">
                  <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Help */}
        <div className="mt-12 text-center">
          <p className="text-foreground/70 mb-4">Didn&apos;t find your answer?</p>
          <button className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-muted/50 transition">
            Contact Our Support Team
          </button>
        </div>
      </div>
    </section>
  )
}
