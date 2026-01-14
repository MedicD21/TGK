import { Metadata } from 'next'
import Button from '@/components/Button'
import Section from '@/components/Section'
import ImpactMetric from '@/components/ImpactMetric'
import CircularCard from '@/components/CircularCard'
import { INITIAL_METRICS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Impact | The Good Kitchen Project',
  description: 'See the real, measurable impact of chef-prepared meals on our community. Stories, data, and transparent reporting.',
}

export default function ImpactPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Our Impact</h1>
          <p className="body-lg">
            Real numbers. Real stories. Real community transformation through food.
          </p>
        </div>
      </Section>

      {/* Live Metrics */}
      <Section>
        <div className="max-w-6xl mx-auto">
          <h2 className="heading-lg mb-12 text-center">Impact By The Numbers</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
            <ImpactMetric
              value={INITIAL_METRICS.donations}
              label="Total Raised"
              format="currency"
              color="orange"
            />
            <ImpactMetric
              value={INITIAL_METRICS.meals}
              label="Meals Served"
              color="sage"
            />
            <ImpactMetric
              value={INITIAL_METRICS.families}
              label="Families Supported"
              color="blue"
            />
            <ImpactMetric
              value={INITIAL_METRICS.chefs}
              label="Chef Partners"
              color="orange"
            />
          </div>

          <p className="text-center text-sm text-charcoal/60 mt-8">
            Last updated: January 2026 • Real-time metrics coming soon
          </p>
        </div>
      </Section>

      {/* Impact Breakdown */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Where We've Made a Difference</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="text-4xl mb-3">🏘️</div>
              <h3 className="heading-sm mb-2">8 Neighborhoods</h3>
              <p className="body-md">
                Active distribution in communities across the city
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="text-4xl mb-3">👨‍🍳</div>
              <h3 className="heading-sm mb-2">245 Service Hours</h3>
              <p className="body-md">
                Chef volunteer hours donated to meal preparation
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h3 className="heading-sm mb-2">12 Partnerships</h3>
              <p className="body-md">
                Collaborations with schools, community centers, and nonprofits
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Impact Stories */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-12 text-center">Stories From Our Community</h2>

          <div className="space-y-12">
            {/* Story 1 */}
            <CircularCard color="sage" outline>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-sage rounded-full flex items-center justify-center text-white text-2xl">
                    👩‍🍳
                  </div>
                  <div>
                    <h3 className="heading-sm mb-1">Chef Maria's First Service Date</h3>
                    <p className="text-sm text-charcoal/60 mb-2">Chef Partner • October 2025</p>
                  </div>
                </div>
                <p className="body-md italic">
                  "I've been a chef for 15 years, but nothing prepared me for the feeling of cooking with this kind of purpose. I made my grandmother's arroz con pollo—the real recipe, nothing cut corner—for 75 families. That evening, I got messages from recipients thanking me. Not for feeding them, but for making them feel seen. That's when I knew I'd found my people."
                </p>
                <div className="pt-3 border-t border-sage/20">
                  <p className="text-sm text-charcoal/80">
                    <strong>Impact:</strong> 75 families served • Now a monthly Chef Resident
                  </p>
                </div>
              </div>
            </CircularCard>

            {/* Story 2 */}
            <CircularCard color="blue" outline>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-muted-blue rounded-full flex items-center justify-center text-white text-2xl">
                    👨‍👩‍👧
                  </div>
                  <div>
                    <h3 className="heading-sm mb-1">A Family's Perspective</h3>
                    <p className="text-sm text-charcoal/60 mb-2">Recipient Family • November 2025</p>
                  </div>
                </div>
                <p className="body-md italic">
                  "When we first heard about The Good Kitchen, I was skeptical. Food assistance usually means canned goods and stale bread. But the first meal we received—a beautiful roasted chicken with vegetables—made my daughter cry. She said, 'Mom, someone made this for us?' That's what dignity looks like. Someone caring enough to make real food."
                </p>
                <div className="pt-3 border-t border-muted-blue/20">
                  <p className="text-sm text-charcoal/80">
                    <strong>Impact:</strong> Regular meal recipient for 3 months • Family of 4
                  </p>
                </div>
              </div>
            </CircularCard>

            {/* Story 3 */}
            <CircularCard color="orange" outline>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-warm-orange rounded-full flex items-center justify-center text-white text-2xl">
                    🍴
                  </div>
                  <div>
                    <h3 className="heading-sm mb-1">Restaurant Partnership Success</h3>
                    <p className="text-sm text-charcoal/60 mb-2">Local Restaurant • December 2025</p>
                  </div>
                </div>
                <p className="body-md italic">
                  "We closed our dining room on Monday nights to partner with The Good Kitchen. Our entire team—from line cooks to managers—works together to prepare 100 meals. It's become the favorite night of the week. We're using our skills for something bigger than ourselves, and our staff culture has completely transformed."
                </p>
                <div className="pt-3 border-t border-warm-orange/20">
                  <p className="text-sm text-charcoal/80">
                    <strong>Impact:</strong> 400+ meals prepared • Ongoing monthly partnership
                  </p>
                </div>
              </div>
            </CircularCard>
          </div>
        </div>
      </Section>

      {/* Transparency Report */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Financial Transparency</h2>

          <div className="bg-white p-8 rounded-3xl shadow-md">
            <h3 className="heading-sm mb-6 text-center">How We Use Every Dollar</h3>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Program Services (Meals & Distribution)</span>
                  <span className="font-bold text-sage">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-sage h-3 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Operations & Infrastructure</span>
                  <span className="font-bold text-muted-blue">10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-muted-blue h-3 rounded-full" style={{ width: '10%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Fundraising & Growth</span>
                  <span className="font-bold text-warm-orange">5%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-warm-orange h-3 rounded-full" style={{ width: '5%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-charcoal/80 text-center">
                We publish detailed financial reports quarterly. As a 501(c)(3) organization, our Form 990 is publicly available.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Goals & Future */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">2026 Goals</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-sage pl-6">
              <h3 className="heading-sm mb-2">15,000 Meals</h3>
              <p className="body-md">
                Nearly double our current impact by expanding chef partnerships and distribution networks.
              </p>
            </div>

            <div className="border-l-4 border-muted-blue pl-6">
              <h3 className="heading-sm mb-2">50 Chef Partners</h3>
              <p className="body-md">
                Grow our network of culinary professionals contributing their skills to community care.
              </p>
            </div>

            <div className="border-l-4 border-warm-orange pl-6">
              <h3 className="heading-sm mb-2">3 New Neighborhoods</h3>
              <p className="body-md">
                Expand into underserved communities that currently lack dignified food access.
              </p>
            </div>

            <div className="border-l-4 border-sage pl-6">
              <h3 className="heading-sm mb-2">Culinary Training Program</h3>
              <p className="body-md">
                Launch a workforce development program connecting community members to culinary careers.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Be Part of Our Impact</h2>
          <p className="body-lg mb-8 text-white/90">
            Every contribution, every service hour, every shared meal creates ripples of change in our community.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/donate" variant="primary" size="lg">
              Donate Today
            </Button>
            <Button href="/chef-partners" variant="secondary" size="lg">
              Become a Chef Partner
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
