import React from 'react'
import { Link } from 'react-router-dom'
import { Crown, Sword, Shield, Star, Users, Calendar, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import Card from '../components/Card'

export default function HomePage() {
  const { state } = useApp()

  const features = [
    {
      icon: Sword,
      title: "Epic Quests & Challenges",
      description: "Immersive Lord of the Rings-inspired adventures tailored for your bachelor party"
    },
    {
      icon: Shield,
      title: "Dynamic Event Coordination",
      description: "AI-powered flow management that adapts to your group's progress and energy"
    },
    {
      icon: Crown,
      title: "Customizable Middle-earth",
      description: "Transform your venue with authentic LOTR scenery and digital decorations"
    },
    {
      icon: Star,
      title: "Themed Audio & Visuals",
      description: "High-quality soundscapes and visuals to transport your party to Middle-earth"
    }
  ]

  return (
    <div className="space-y-section">
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      {/* Hero Section */}
      <section className="text-center space-y-content py-16" aria-labelledby="hero-heading">
        <div className="space-y-items">
          <h1 id="hero-heading" className="text-6xl font-medieval font-bold text-ring-gold text-shadow">
            Quest Companion
          </h1>
          <p className="text-2xl text-middle-earth-300 max-w-3xl mx-auto">
            Elevate your Lord of the Rings-themed bachelor party with a quest-giving AI assistant
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4" role="banner" aria-label="Inspirational quote">
          <Sparkles className="w-8 h-8 text-ring-gold animate-pulse" aria-hidden="true" />
          <p className="text-lg text-middle-earth-200 italic">
            "Not all who wander are lost... but every bachelor party needs a guide"
          </p>
          <Sparkles className="w-8 h-8 text-ring-gold animate-pulse" aria-hidden="true" />
        </div>

        <div className="space-y-items">
          {!state.user ? (
            <Button
              as={Link}
              to="/onboarding"
              size="lg"
              leftIcon={<Crown className="w-6 h-6" />}
              className="animate-fade-in"
            >
              Begin Your Quest
            </Button>
          ) : (
            <Button
              as={Link}
              to="/dashboard"
              size="lg"
              leftIcon={<Crown className="w-6 h-6" />}
              className="animate-fade-in"
            >
              Continue Your Adventure
            </Button>
          )}

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-middle-earth-400">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>Perfect for groups of 4-20</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>2-8 hour experiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="main-content" className="space-y-content" aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-4xl font-medieval font-bold text-center text-ring-gold">
          Features Worthy of the Fellowship
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              variant="hover"
              className="p-8 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-4">
                <div className="bg-ring-gold rounded-lg p-3 flex-shrink-0" aria-hidden="true">
                  <feature.icon className="w-6 h-6 text-middle-earth-900" />
                </div>
                <div>
                  <h3 className="text-xl font-medieval font-semibold text-ring-gold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-middle-earth-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="text-center" aria-labelledby="subscription-heading">
        <Card className="p-12 border-ring-gold">
          <h2 id="subscription-heading" className="text-3xl font-medieval font-bold text-ring-gold mb-4">
            Join the Fellowship
          </h2>
          <p className="text-middle-earth-300 mb-8 max-w-2xl mx-auto">
            Subscribe to unlock unlimited quests, premium decorations, and AI assistance 
            for unforgettable bachelor party adventures in Middle-earth.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6" role="article" aria-labelledby="hobbit-plan">
              <h3 id="hobbit-plan" className="text-lg font-semibold text-ring-silver mb-2">Hobbit</h3>
              <p className="text-2xl font-bold text-ring-gold mb-4" aria-label="29 dollars per month">$29/month</p>
              <p className="text-sm text-middle-earth-400">Perfect for intimate gatherings (4-8 guests)</p>
            </Card>
            <Card className="p-6 bg-gradient-to-br from-ring-gold to-ring-silver text-middle-earth-900 transform scale-105 border-2 border-ring-gold" role="article" aria-labelledby="ranger-plan" aria-label="Most popular plan">
              <h3 id="ranger-plan" className="text-lg font-semibold mb-2">Ranger</h3>
              <p className="text-2xl font-bold mb-4" aria-label="59 dollars per month">$59/month</p>
              <p className="text-sm">Ideal for most bachelor parties (8-15 guests)</p>
            </Card>
            <Card className="p-6" role="article" aria-labelledby="king-plan">
              <h3 id="king-plan" className="text-lg font-semibold text-ring-silver mb-2">King</h3>
              <p className="text-2xl font-bold text-ring-gold mb-4" aria-label="99 dollars per month">$99/month</p>
              <p className="text-sm text-middle-earth-400">Epic adventures for large groups (15+ guests)</p>
            </Card>
          </div>
        </Card>
      </section>
    </div>
  )
}
