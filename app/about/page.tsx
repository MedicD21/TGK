import { Metadata } from 'next'
import Button from '@/components/Button'
import Section from '@/components/Section'
import CircularCard from '@/components/CircularCard'

export const metadata: Metadata = {
  title: 'About Us | The Good Kitchen Project',
  description: 'Learn about our mission to create dignity, nourishment, and community through chef-prepared meals for families in need.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-12 md:pt-20" background="light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="heading-xl mb-6">About The Good Kitchen Project</h1>
          <p className="body-lg">
            We believe food is more than fuel. It's care, connection, and community. That's why we partner with chefs to serve meals that honor both the hands that make them and the people who receive them.
          </p>
        </div>
      </Section>

      {/* Origin Story */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-6">How We Started</h2>
          <div className="space-y-4 body-lg">
            <p>
              The Good Kitchen Project began with a simple observation: while food insecurity affects millions, our communities are filled with talented culinary professionals eager to give back.
            </p>
            <p>
              We saw an opportunity to bridge this gap—not with charity, but with partnership. Not with handouts, but with hand-crafted meals. Not with pity, but with dignity.
            </p>
            <p>
              What started as a small network of chefs volunteering their time has grown into a movement that's changing how we think about food access, community care, and the role of culinary professionals in building stronger neighborhoods.
            </p>
          </div>
        </div>
      </Section>

      {/* Core Values */}
      <Section background="light">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4">What We Believe</h2>
          <p className="body-lg max-w-3xl mx-auto">
            Our values guide everything we do, from how we partner with chefs to how we serve communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <CircularCard color="sage" outline>
            <h3 className="heading-sm mb-3">Dignity First</h3>
            <p className="body-md">
              Everyone deserves access to good food. Not okay food. Not emergency rations. Good food. Restaurant-quality meals prepared with care and respect.
            </p>
          </CircularCard>

          <CircularCard color="blue" outline>
            <h3 className="heading-sm mb-3">Community-Powered</h3>
            <p className="body-md">
              This is neighbors feeding neighbors. We activate local talent, support local food systems, and strengthen the social fabric of our communities.
            </p>
          </CircularCard>

          <CircularCard color="orange" outline>
            <h3 className="heading-sm mb-3">Chef Excellence</h3>
            <p className="body-md">
              We honor the craft of cooking. Our chef partners bring their full creativity and skill, because the people we serve deserve nothing less.
            </p>
          </CircularCard>

          <CircularCard color="sage" outline>
            <h3 className="heading-sm mb-3">Radical Transparency</h3>
            <p className="body-md">
              Every dollar is tracked. Every meal is counted. Every impact is measured. We operate with full accountability to our community and donors.
            </p>
          </CircularCard>
        </div>
      </Section>

      {/* The Model */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-6">The Chef-Powered Model</h2>
          <div className="space-y-4 body-lg">
            <p>
              Traditional food assistance often relies on shelf-stable processed foods and institutional kitchens. We took a different approach.
            </p>
            <p>
              By partnering with professional chefs—from restaurant professionals to culinary students to home cooks with serious skills—we tap into existing culinary infrastructure and expertise.
            </p>
            <p>
              Chefs participate through <strong>Guest Service Dates</strong> (one-time meal prep sessions) or <strong>Chef Residencies</strong> (ongoing commitments). They bring creativity, technique, and passion to every dish.
            </p>
            <p>
              The result? Meals that people are excited to eat. Meals that feel like care, not charity. Meals that remind us all that we belong to each other.
            </p>
          </div>
        </div>
      </Section>

      {/* Why Food Dignity Matters */}
      <Section background="dark">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-lg mb-6">Why Food Dignity Matters</h2>
          <div className="space-y-4 body-lg text-white/90">
            <p>
              Food insecurity isn't just about calories. It's about stress, shame, and the mental toll of constantly worrying where your next meal will come from.
            </p>
            <p>
              When we provide restaurant-quality meals prepared by skilled chefs, we're saying: <em>You matter. Your experience matters. You deserve the same care and quality as anyone else.</em>
            </p>
            <p>
              That shift—from survival to dignity—changes everything. It changes how families feel about asking for help. It changes the community conversation around food access. And it changes what's possible when we work together.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="heading-lg mb-6">Join The Movement</h2>
          <p className="body-lg mb-8">
            Whether you're a chef, a donor, or someone who believes in building stronger communities through food, there's a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/donate" variant="primary" size="lg">
              Support Our Mission
            </Button>
            <Button href="/chef-partners" variant="secondary" size="lg">
              Become a Chef Partner
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Get in Touch
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
