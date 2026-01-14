import { Metadata } from 'next'
import Section from '@/components/Section'
import DonationForm from '@/components/DonationForm'
import CircularCard from '@/components/CircularCard'

export const metadata: Metadata = {
  title: 'Donate | The Good Kitchen Project',
  description: 'Support our mission to provide chef-prepared meals to families in need. Every donation makes a direct impact.',
}

export default function DonatePage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Support Our Mission</h1>
          <p className="body-lg">
            Every donation directly funds chef-prepared meals for families in need. 100% of your contribution goes toward ingredients, kitchen operations, and distribution.
          </p>
        </div>
      </Section>

      {/* Donation Form Section */}
      <Section>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="heading-lg mb-4">Make Your Donation</h2>
            <p className="body-md">
              Choose a one-time gift or join our sustaining donor community with a monthly contribution.
            </p>
          </div>

          <DonationForm />
        </div>
      </Section>

      {/* Impact Breakdown */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Where Your Money Goes</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CircularCard color="sage" outline>
              <div className="text-center">
                <div className="text-4xl font-bold text-sage mb-2">$25</div>
                <p className="body-md">
                  Provides ingredients for <strong>3 complete meals</strong> prepared by our chef partners.
                </p>
              </div>
            </CircularCard>

            <CircularCard color="blue" outline>
              <div className="text-center">
                <div className="text-4xl font-bold text-muted-blue mb-2">$100</div>
                <p className="body-md">
                  Supports a <strong>full service date</strong> including ingredients and kitchen operations.
                </p>
              </div>
            </CircularCard>

            <CircularCard color="orange" outline>
              <div className="text-center">
                <div className="text-4xl font-bold text-warm-orange mb-2">$500</div>
                <p className="body-md">
                  Funds <strong>one week of meals</strong> for a family of four.
                </p>
              </div>
            </CircularCard>
          </div>

          <div className="mt-8 p-6 bg-white rounded-2xl shadow-sm border-2 border-gray-100">
            <h3 className="heading-sm mb-4 text-center">Transparency Commitment</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-sage mb-1">85%</div>
                <p className="text-sm text-charcoal/80">Direct Program Costs<br />(meals & distribution)</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-muted-blue mb-1">10%</div>
                <p className="text-sm text-charcoal/80">Operations & Infrastructure</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-warm-orange mb-1">5%</div>
                <p className="text-sm text-charcoal/80">Fundraising & Growth</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Why Donate */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Why Your Support Matters</h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage rounded-full flex items-center justify-center text-white text-xl">
                🍽️
              </div>
              <div>
                <h3 className="heading-sm mb-2">Quality Over Quantity</h3>
                <p className="body-md">
                  We don't cut corners. Your donation ensures families receive restaurant-quality meals prepared with fresh ingredients and culinary expertise.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-muted-blue rounded-full flex items-center justify-center text-white text-xl">
                🤝
              </div>
              <div>
                <h3 className="heading-sm mb-2">Community Investment</h3>
                <p className="body-md">
                  Your support keeps money local, partners with neighborhood chefs, and strengthens community food systems.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-warm-orange rounded-full flex items-center justify-center text-white text-xl">
                ❤️
              </div>
              <div>
                <h3 className="heading-sm mb-2">Dignity, Not Charity</h3>
                <p className="body-md">
                  Every dollar helps us provide food access without stigma, shame, or sacrifice of quality. Food is care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Other Ways to Give */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Other Ways to Give</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="heading-sm mb-3">Corporate Matching</h3>
              <p className="body-md mb-4">
                Many employers match charitable donations. Check if your company participates to double your impact.
              </p>
              <p className="text-sm text-charcoal/60">
                Our Tax ID: [XX-XXXXXXX]
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="heading-sm mb-3">Stock or Crypto Donations</h3>
              <p className="body-md mb-4">
                We accept donations of appreciated securities and cryptocurrency for potential tax advantages.
              </p>
              <p className="text-sm text-charcoal/60">
                Contact us for transfer details
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="heading-sm mb-3">Planned Giving</h3>
              <p className="body-md mb-4">
                Include The Good Kitchen Project in your will or estate planning to create lasting impact.
              </p>
              <p className="text-sm text-charcoal/60">
                We'll work with your financial advisor
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="heading-sm mb-3">In-Kind Donations</h3>
              <p className="body-md mb-4">
                Kitchen equipment, commercial refrigeration, or bulk ingredients—contact us to coordinate.
              </p>
              <p className="text-sm text-charcoal/60">
                Must meet food safety standards
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Donation FAQ</h2>

          <div className="space-y-6">
            <div className="border-l-4 border-sage pl-6">
              <h3 className="font-semibold text-lg mb-2">Are donations tax-deductible?</h3>
              <p className="body-md">
                Yes. The Good Kitchen Project is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the fullest extent permitted by law.
              </p>
            </div>

            <div className="border-l-4 border-muted-blue pl-6">
              <h3 className="font-semibold text-lg mb-2">How do I receive a receipt?</h3>
              <p className="body-md">
                You'll receive an email receipt immediately after your donation is processed. This serves as your tax documentation.
              </p>
            </div>

            <div className="border-l-4 border-warm-orange pl-6">
              <h3 className="font-semibold text-lg mb-2">Can I cancel my monthly donation?</h3>
              <p className="body-md">
                Absolutely. You can cancel or modify your recurring donation at any time by contacting us or through your donor portal.
              </p>
            </div>

            <div className="border-l-4 border-sage pl-6">
              <h3 className="font-semibold text-lg mb-2">Is my payment information secure?</h3>
              <p className="body-md">
                Yes. We use Stripe, a industry-leading payment processor, to securely handle all transactions. We never see or store your payment details.
              </p>
            </div>

            <div className="border-l-4 border-muted-blue pl-6">
              <h3 className="font-semibold text-lg mb-2">How will I know my donation made an impact?</h3>
              <p className="body-md">
                Donors receive quarterly impact reports showing exactly how contributions were used, including meals served and families supported.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Questions About Donating?</h2>
          <p className="body-lg mb-8 text-white/90">
            We're here to help. Reach out if you have questions about giving, need donation documentation, or want to discuss major gifts.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-charcoal rounded-full font-semibold hover:bg-gray-100 transition-all"
          >
            Contact Our Team
          </a>
        </div>
      </Section>
    </>
  )
}
