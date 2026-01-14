import Button from '@/components/Button'
import Section from '@/components/Section'
import CircularCard from '@/components/CircularCard'
import ImpactMetric from '@/components/ImpactMetric'
import { INITIAL_METRICS, MISSION } from '@/lib/constants'

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Section className="pt-12 pb-20 md:pt-20 md:pb-32" background="light">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="heading-xl mb-6 animate-fade-in">
            {MISSION.headline}
          </h1>
          <p className="body-lg mb-8 animate-slide-up">
            {MISSION.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in">
            <Button href="/donate" variant="primary" size="lg">
              Donate Now
            </Button>
            <Button href="/chef-partners" variant="secondary" size="lg">
              Become a Chef Partner
            </Button>
          </div>
          <p className="mt-8 text-lg text-charcoal/60 italic">
            "{MISSION.tagline}"
          </p>
        </div>
      </Section>

      {/* What We Do */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">What We Do</h2>
          <p className="body-lg max-w-3xl mx-auto">
            We connect skilled chefs with communities in need, creating a dignified food system that honors both the makers and receivers of good meals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <CircularCard color="sage" outline>
            <div className="text-center">
              <div className="w-16 h-16 bg-sage rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🌱</span>
              </div>
              <h3 className="heading-sm mb-3">Chef-Powered Quality</h3>
              <p className="body-md">
                Every meal is prepared by skilled culinary professionals using fresh, quality ingredients. No compromises on taste or nutrition.
              </p>
            </div>
          </CircularCard>

          <CircularCard color="blue" outline>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted-blue rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🏙️</span>
              </div>
              <h3 className="heading-sm mb-3">Community Partnership</h3>
              <p className="body-md">
                We partner with local restaurants, culinary schools, and food businesses to create a sustainable ecosystem of care.
              </p>
            </div>
          </CircularCard>

          <CircularCard color="orange" outline>
            <div className="text-center">
              <div className="w-16 h-16 bg-warm-orange rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🤲</span>
              </div>
              <h3 className="heading-sm mb-3">Dignity First</h3>
              <p className="body-md">
                Food is delivered with respect and care. No lines, no stigma—just neighbors helping neighbors with good meals.
              </p>
            </div>
          </CircularCard>
        </div>
      </Section>

      {/* How It Works */}
      <Section background="light">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">How It Works</h2>
          <p className="body-lg max-w-3xl mx-auto">
            A simple, dignified process that connects talented chefs with families who need support.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-sage text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="heading-sm mb-2">Chef Partnership</h3>
                <p className="body-md">
                  Local chefs and culinary professionals join our network, committing to prepare meals during scheduled service dates or residencies.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-muted-blue text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="heading-sm mb-2">Meal Preparation</h3>
                <p className="body-md">
                  Chefs prepare restaurant-quality meals using fresh ingredients, following strict safety and quality standards. Creativity encouraged.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-warm-orange text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="heading-sm mb-2">Dignified Distribution</h3>
                <p className="body-md">
                  Meals are delivered directly to families or distributed through trusted community partners, maintaining privacy and respect.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button href="/how-it-works" variant="outline" size="lg">
              Learn More About Our Process
            </Button>
          </div>
        </div>
      </Section>

      {/* Impact Metrics */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">Our Impact</h2>
          <p className="body-lg max-w-3xl mx-auto">
            Real numbers. Real impact. Real community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <ImpactMetric
            value={INITIAL_METRICS.donations}
            label="Raised"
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

        <div className="text-center mt-12">
          <Button href="/impact" variant="outline" size="lg">
            See Our Full Impact Story
          </Button>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="dark">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Ready to Make a Difference?</h2>
          <p className="body-lg mb-8 text-white/80">
            Whether you're a chef looking to give back or someone who wants to support our mission, there's a place for you at The Good Kitchen.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/donate" variant="primary" size="lg">
              Support Our Mission
            </Button>
            <Button href="/chef-partners" variant="secondary" size="lg">
              Join as a Chef
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
