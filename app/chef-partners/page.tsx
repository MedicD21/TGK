import { Metadata } from 'next'
import Button from '@/components/Button'
import Section from '@/components/Section'
import CircularCard from '@/components/CircularCard'
import ChefApplicationForm from '@/components/ChefApplicationForm'

export const metadata: Metadata = {
  title: 'Chef Partners | The Good Kitchen Project',
  description: 'Join our network of chef partners. Create meaningful impact through your culinary skills with Guest Service Dates or Chef Residencies.',
}

export default function ChefPartnersPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">Become a Chef Partner</h1>
          <p className="body-lg">
            Use your culinary skills to create meaningful impact. Join our network of chefs who are feeding community and building dignity through good food.
          </p>
        </div>
      </Section>

      {/* Why Partner */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Why Chef Partners Choose Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CircularCard color="sage">
              <h3 className="heading-sm mb-2">Creative Freedom</h3>
              <p className="body-md">
                Design your own menus within budget. No institutional recipes. No corporate restrictions. Just your creativity and care.
              </p>
            </CircularCard>

            <CircularCard color="blue">
              <h3 className="heading-sm mb-2">Flexible Commitment</h3>
              <p className="body-md">
                One-time service dates or ongoing residencies. You choose what works for your schedule and availability.
              </p>
            </CircularCard>

            <CircularCard color="orange">
              <h3 className="heading-sm mb-2">Real Impact</h3>
              <p className="body-md">
                See exactly how your work creates change. Every meal counted, every family served, every community strengthened.
              </p>
            </CircularCard>

            <CircularCard color="sage">
              <h3 className="heading-sm mb-2">Professional Community</h3>
              <p className="body-md">
                Join a network of culinary professionals committed to service. Share techniques, recipes, and the joy of giving back.
              </p>
            </CircularCard>
          </div>
        </div>
      </Section>

      {/* Partnership Options */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Partnership Options</h2>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-md border-l-4 border-sage">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-sage rounded-full flex items-center justify-center text-white text-2xl">
                  📅
                </div>
                <div>
                  <h3 className="heading-sm mb-2">Guest Chef Service Dates</h3>
                  <p className="body-md mb-3">
                    Perfect for: Chefs who want to contribute on their own schedule
                  </p>
                  <ul className="space-y-1 body-md text-charcoal/80">
                    <li>• Single-session commitment (4-6 hours)</li>
                    <li>• Prepare 50-100 meals per session</li>
                    <li>• Full ingredient budget provided</li>
                    <li>• Weekend and evening slots available</li>
                    <li>• Repeat as often as you'd like</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md border-l-4 border-muted-blue">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-muted-blue rounded-full flex items-center justify-center text-white text-2xl">
                  🏆
                </div>
                <div>
                  <h3 className="heading-sm mb-2">Chef Residencies</h3>
                  <p className="body-md mb-3">
                    Perfect for: Chefs ready for ongoing impact and deeper community connection
                  </p>
                  <ul className="space-y-1 body-md text-charcoal/80">
                    <li>• Monthly or bi-weekly commitment</li>
                    <li>• Develop signature dishes and seasonal menus</li>
                    <li>• Featured profile on our website and social media</li>
                    <li>• Mentorship opportunities with culinary students</li>
                    <li>• Build lasting relationships with recipients</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md border-l-4 border-warm-orange">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-warm-orange rounded-full flex items-center justify-center text-white text-2xl">
                  🍴
                </div>
                <div>
                  <h3 className="heading-sm mb-2">Restaurant Partnerships</h3>
                  <p className="body-md mb-3">
                    Perfect for: Restaurant teams wanting to contribute collectively
                  </p>
                  <ul className="space-y-1 body-md text-charcoal/80">
                    <li>• Use your existing kitchen during off-hours</li>
                    <li>• Engage your entire team in service</li>
                    <li>• Ingredient donations or bulk meal preparation</li>
                    <li>• Brand alignment with community impact</li>
                    <li>• Flexible collaboration models</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* What We Provide */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">What We Provide</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Ingredient Budget</h3>
                <p className="text-sm text-charcoal/80">Quality ingredients within agreed budget</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Kitchen Access</h3>
                <p className="text-sm text-charcoal/80">Certified commercial kitchen space</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Supplies & Equipment</h3>
                <p className="text-sm text-charcoal/80">Packaging, containers, and cooking tools</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Liability Coverage</h3>
                <p className="text-sm text-charcoal/80">Insurance protection during service</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Distribution Coordination</h3>
                <p className="text-sm text-charcoal/80">We handle all meal delivery logistics</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-sage rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <div>
                <h3 className="font-semibold mb-1">Recognition & Appreciation</h3>
                <p className="text-sm text-charcoal/80">Public acknowledgment of your contribution</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Requirements */}
      <Section background="light">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Requirements</h2>

          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <ul className="space-y-3 body-md">
              <li className="flex items-start gap-3">
                <span className="text-sage font-bold">•</span>
                <span><strong>Food Safety Certification:</strong> Current ServSafe, Food Handler's Card, or equivalent (we can help you obtain this)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage font-bold">•</span>
                <span><strong>Culinary Experience:</strong> Professional training, culinary school, or significant cooking experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage font-bold">•</span>
                <span><strong>Commitment to Quality:</strong> Willingness to prepare meals with the same care as for paying customers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-sage font-bold">•</span>
                <span><strong>Respect for Mission:</strong> Alignment with our values of dignity, community, and food access</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Application Form */}
      <Section id="apply">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Apply to Become a Chef Partner</h2>
            <p className="body-lg">
              Fill out the form below and we'll be in touch within 2-3 business days to discuss next steps.
            </p>
          </div>

          <ChefApplicationForm />
        </div>
      </Section>

      {/* Questions CTA */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Have Questions?</h2>
          <p className="body-lg mb-8 text-white/90">
            We'd love to talk with you about partnership opportunities and answer any questions you have.
          </p>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>
      </Section>
    </>
  )
}
