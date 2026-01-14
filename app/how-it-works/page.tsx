import { Metadata } from 'next'
import Button from '@/components/Button'
import Section from '@/components/Section'
import CircularCard from '@/components/CircularCard'

export const metadata: Metadata = {
  title: 'How It Works | The Good Kitchen Project',
  description: 'Learn about our chef partnership model, meal preparation standards, and dignified distribution process.',
}

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">How It Works</h1>
          <p className="body-lg">
            A transparent, dignified process that connects culinary talent with community need. Here's exactly how we operate.
          </p>
        </div>
      </Section>

      {/* Overview */}
      <Section>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-sage rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">👨‍🍳</span>
              </div>
              <h3 className="heading-sm mb-2">Chefs Partner</h3>
              <p className="body-md">
                Professional chefs join our network
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-muted-blue rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">🍽️</span>
              </div>
              <h3 className="heading-sm mb-2">Meals Prepared</h3>
              <p className="body-md">
                Restaurant-quality food is created
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-warm-orange rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">❤️</span>
              </div>
              <h3 className="heading-sm mb-2">Families Served</h3>
              <p className="body-md">
                Meals reach those who need them
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Chef Partnership Model */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Chef Partnership Model</h2>

          <div className="space-y-8">
            <CircularCard color="sage" outline>
              <h3 className="heading-sm mb-3">Guest Chef Service Dates</h3>
              <p className="body-md mb-4">
                One-time meal preparation sessions perfect for chefs who want to contribute on their schedule.
              </p>
              <ul className="space-y-2 body-md ml-6">
                <li>• Flexible scheduling (evenings, weekends, or chef's availability)</li>
                <li>• Typically prepare 50-100 meals per session</li>
                <li>• Full creative freedom within budget guidelines</li>
                <li>• All ingredients and supplies provided</li>
                <li>• 4-6 hour commitment</li>
              </ul>
            </CircularCard>

            <CircularCard color="blue" outline>
              <h3 className="heading-sm mb-3">Chef Residencies</h3>
              <p className="body-md mb-4">
                Ongoing partnerships for chefs committed to regular service and deeper community impact.
              </p>
              <ul className="space-y-2 body-md ml-6">
                <li>• Monthly or bi-weekly service commitment</li>
                <li>• Develop signature dishes and menu rotations</li>
                <li>• Mentorship opportunities with culinary students</li>
                <li>• Featured recognition on our platforms</li>
                <li>• Build lasting relationships with the community</li>
              </ul>
            </CircularCard>

            <CircularCard color="orange" outline>
              <h3 className="heading-sm mb-3">Restaurant Partnerships</h3>
              <p className="body-md mb-4">
                Restaurants can contribute through kitchen time, bulk meal prep, or ingredient donations.
              </p>
              <ul className="space-y-2 body-md ml-6">
                <li>• Use existing kitchen infrastructure</li>
                <li>• Prepare meals during off-hours or slow periods</li>
                <li>• Team-building opportunity for staff</li>
                <li>• Community recognition and brand alignment</li>
                <li>• Flexible contribution models</li>
              </ul>
            </CircularCard>
          </div>
        </div>
      </Section>

      {/* Meal Standards */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Our Meal Standards</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-sage pl-6">
              <h3 className="heading-sm mb-2">Quality First</h3>
              <p className="body-md">
                Fresh ingredients, proper technique, and the same care you'd give a paying customer. No compromises.
              </p>
            </div>

            <div className="border-l-4 border-muted-blue pl-6">
              <h3 className="heading-sm mb-2">Nutrition Balanced</h3>
              <p className="body-md">
                Meals include protein, vegetables, and whole grains. Delicious AND nourishing.
              </p>
            </div>

            <div className="border-l-4 border-warm-orange pl-6">
              <h3 className="heading-sm mb-2">Safety Certified</h3>
              <p className="body-md">
                All chefs maintain food handler certifications. Kitchens meet health department standards.
              </p>
            </div>

            <div className="border-l-4 border-sage pl-6">
              <h3 className="heading-sm mb-2">Dietary Accommodations</h3>
              <p className="body-md">
                We work to accommodate allergies, religious requirements, and cultural preferences.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Distribution Process */}
      <Section background="light">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Distribution & Dignity</h2>

          <div className="space-y-6 body-lg">
            <p>
              How we deliver meals is just as important as what we deliver. Our distribution process prioritizes privacy, respect, and ease.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="heading-sm mb-3">Direct Delivery</h3>
                <p className="body-md">
                  Meals are delivered directly to homes by trusted volunteers or community partners. No pickup lines. No public identification of need.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="heading-sm mb-3">Community Hubs</h3>
                <p className="body-md">
                  Distribution through schools, community centers, and faith organizations—places people already visit regularly.
                </p>
              </div>
            </div>

            <div className="bg-sage/10 p-6 rounded-2xl border-2 border-sage/20 mt-6">
              <p className="body-md font-medium">
                <strong>Privacy Commitment:</strong> We never share recipient information. We never require public acknowledgment. We never create systems that stigmatize food access.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* The Process */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-8 text-center">Step-by-Step Process</h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h3 className="heading-sm mb-2">Chef Applies & Onboards</h3>
                <p className="body-md">Simple application, food safety verification, kitchen orientation.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h3 className="heading-sm mb-2">Service Date Scheduled</h3>
                <p className="body-md">Chef chooses available date, receives ingredient budget and pickup details.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <h3 className="heading-sm mb-2">Menu Planned</h3>
                <p className="body-md">Chef designs menu within budget, submits for approval (usually approved immediately).</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">4</div>
              <div>
                <h3 className="heading-sm mb-2">Meals Prepared</h3>
                <p className="body-md">Chef cooks meals following safety protocols, packages for distribution.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">5</div>
              <div>
                <h3 className="heading-sm mb-2">Distribution Coordinated</h3>
                <p className="body-md">Meals delivered to families or distribution partners same day for freshness.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold">6</div>
              <div>
                <h3 className="heading-sm mb-2">Impact Measured</h3>
                <p className="body-md">Every meal counted, every dollar tracked, every chef thanked.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Ready to Get Started?</h2>
          <p className="body-lg mb-8 text-white/90">
            Join our network of chef partners or support our mission through donations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/chef-partners" variant="secondary" size="lg">
              Become a Chef Partner
            </Button>
            <Button href="/donate" variant="primary" size="lg">
              Support Through Donations
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
