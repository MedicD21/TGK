import { Metadata } from 'next'
import Section from '@/components/Section'
import ContactForm from '@/components/ContactForm'
import CircularCard from '@/components/CircularCard'

export const metadata: Metadata = {
  title: 'Contact Us | The Good Kitchen Project',
  description: 'Get in touch with The Good Kitchen Project. We\'re here to answer questions about partnerships, donations, and our mission.',
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Get In Touch</h1>
          <p className="body-lg">
            Whether you're a chef interested in partnering, a donor with questions, or someone who wants to learn more about our work—we'd love to hear from you.
          </p>
        </div>
      </Section>

      {/* Contact Methods */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <CircularCard color="sage">
              <div className="text-center">
                <div className="w-16 h-16 bg-sage rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                  📧
                </div>
                <h3 className="heading-sm mb-2">Email</h3>
                <a
                  href="mailto:hello@goodkitchenproject.org"
                  className="text-charcoal/80 hover:text-sage transition-colors"
                >
                  hello@goodkitchenproject.org
                </a>
              </div>
            </CircularCard>

            <CircularCard color="blue">
              <div className="text-center">
                <div className="w-16 h-16 bg-muted-blue rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                  📱
                </div>
                <h3 className="heading-sm mb-2">Phone</h3>
                <a
                  href="tel:+15555551234"
                  className="text-charcoal/80 hover:text-muted-blue transition-colors"
                >
                  (555) 555-1234
                </a>
                <p className="text-sm text-charcoal/60 mt-1">Mon-Fri, 9am-5pm</p>
              </div>
            </CircularCard>

            <CircularCard color="orange">
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-orange rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl">
                  📍
                </div>
                <h3 className="heading-sm mb-2">Address</h3>
                <p className="text-charcoal/80">
                  123 Community Way<br />
                  Suite 100<br />
                  Your City, ST 12345
                </p>
              </div>
            </CircularCard>
          </div>
        </div>
      </Section>

      {/* Contact Form */}
      <Section background="light">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-lg mb-4">Send Us a Message</h2>
            <p className="body-md">
              Fill out the form below and we'll get back to you within 1-2 business days.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg">
            <ContactForm />
          </div>
        </div>
      </Section>

      {/* Specific Inquiries */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Specific Inquiries</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-2 border-sage/20 p-6 rounded-2xl">
              <h3 className="heading-sm mb-3">Chef Partnerships</h3>
              <p className="body-md mb-4">
                Interested in joining our chef network? We'd love to discuss partnership opportunities.
              </p>
              <a
                href="/chef-partners#apply"
                className="text-sage font-semibold hover:underline"
              >
                Apply Now →
              </a>
            </div>

            <div className="border-2 border-muted-blue/20 p-6 rounded-2xl">
              <h3 className="heading-sm mb-3">Donation Questions</h3>
              <p className="body-md mb-4">
                Have questions about making a donation, recurring gifts, or corporate matching?
              </p>
              <a
                href="mailto:donate@goodkitchenproject.org"
                className="text-muted-blue font-semibold hover:underline"
              >
                donate@goodkitchenproject.org →
              </a>
            </div>

            <div className="border-2 border-warm-orange/20 p-6 rounded-2xl">
              <h3 className="heading-sm mb-3">Media & Press</h3>
              <p className="body-md mb-4">
                Media inquiries, interview requests, and press materials.
              </p>
              <a
                href="mailto:press@goodkitchenproject.org"
                className="text-warm-orange font-semibold hover:underline"
              >
                press@goodkitchenproject.org →
              </a>
            </div>

            <div className="border-2 border-sage/20 p-6 rounded-2xl">
              <h3 className="heading-sm mb-3">Volunteer Opportunities</h3>
              <p className="body-md mb-4">
                Looking to help beyond the kitchen? We have opportunities for volunteers in distribution, coordination, and outreach.
              </p>
              <a
                href="mailto:volunteer@goodkitchenproject.org"
                className="text-sage font-semibold hover:underline"
              >
                volunteer@goodkitchenproject.org →
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section background="light">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Quick Answers</h2>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">How do I receive meals?</h3>
              <p className="body-md">
                We work with community partners including schools, community centers, and faith organizations to distribute meals. Contact us to learn about distribution locations near you or to request direct delivery services.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Can my organization partner with you?</h3>
              <p className="body-md">
                Yes! We're always looking for community partners to help with distribution, outreach, or kitchen space. Reach out to discuss partnership opportunities.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">Do you accept food donations?</h3>
              <p className="body-md">
                We primarily work with fresh ingredients purchased from local suppliers to ensure quality and safety. However, we accept donations of commercial kitchen equipment and non-perishable staples. Contact us to discuss in-kind contributions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-semibold text-lg mb-2">How can my business get involved?</h3>
              <p className="body-md">
                Businesses can support through financial sponsorships, employee volunteer programs, kitchen space donations, or ingredient partnerships. We'd love to create a custom partnership aligned with your values.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Office Hours */}
      <Section>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="heading-lg mb-6">Office Hours</h2>
          <div className="bg-charcoal/5 p-8 rounded-3xl">
            <div className="space-y-3 body-lg">
              <p><strong>Monday - Friday:</strong> 9:00 AM - 5:00 PM</p>
              <p><strong>Saturday:</strong> 10:00 AM - 2:00 PM</p>
              <p><strong>Sunday:</strong> Closed</p>
            </div>
            <p className="mt-6 text-sm text-charcoal/60">
              We respond to all inquiries within 1-2 business days
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
