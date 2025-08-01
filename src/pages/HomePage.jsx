import React from 'react'
import { Link } from 'react-router-dom'
import { Crown, Sword, Shield, Star, Users, Calendar, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'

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
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8 py-16">
        <div className="space-y-4">
          <h1 className="text-6xl font-medieval font-bold text-ring-gold text-shadow">
            Quest Companion
          </h1>
          <p className="text-2xl text-middle-earth-300 max-w-3xl mx-auto">
            Elevate your Lord of the Rings-themed bachelor party with a quest-giving AI assistant
          </p>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <Sparkles className="w-8 h-8 text-ring-gold animate-pulse" />
          <p className="text-lg text-middle-earth-200 italic">
            "Not all who wander are lost... but every bachelor party needs a guide"
          </p>
          <Sparkles className="w-8 h-8 text-ring-gold animate-pulse" />
        </div>

        <div className="space-y-4">
          {!state.user ? (
            <Link
              to="/onboarding"
              className="inline-flex items-center space-x-3 bg-ring-gold text-middle-earth-900 px-8 py-4 rounded-lg font-bold text-lg hover:glow-ring transition-all duration-300 transform hover:scale-105"
            >
              <Crown className="w-6 h-6" />
              <span>Begin Your Quest</span>
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="inline-flex items-center space-x-3 bg-ring-gold text-middle-earth-900 px-8 py-4 rounded-lg font-bold text-lg hover:glow-ring transition-all duration-300 transform hover:scale-105"
            >
              <Crown className="w-6 h-6" />
              <span>Continue Your Adventure</span>
            </Link>
          )}

          <div className="flex items-center justify-center space-x-6 text-sm text-middle-earth-400">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4" />
              <span>Perfect for groups of 4-20</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>2-8 hour experiences</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-12">
        <h2 className="text-4xl font-medieval font-bold text-center text-ring-gold">
          Features Worthy of the Fellowship
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-middle-earth-800 rounded-lg p-8 border border-middle-earth-600 hover:border-ring-gold transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-ring-gold rounded-lg p-3 flex-shrink-0">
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
            </div>
          ))}
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="text-center bg-middle-earth-800 rounded-xl p-12 border border-ring-gold">
        <h2 className="text-3xl font-medieval font-bold text-ring-gold mb-4">
          Join the Fellowship
        </h2>
        <p className="text-middle-earth-300 mb-8 max-w-2xl mx-auto">
          Subscribe to unlock unlimited quests, premium decorations, and AI assistance 
          for unforgettable bachelor party adventures in Middle-earth.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-middle-earth-700 rounded-lg p-6 border border-middle-earth-600">
            <h3 className="text-lg font-semibold text-ring-silver mb-2">Hobbit</h3>
            <p className="text-2xl font-bold text-ring-gold mb-4">$29/month</p>
            <p className="text-sm text-middle-earth-400">Perfect for intimate gatherings (4-8 guests)</p>
          </div>
          <div className="bg-gradient-to-br from-ring-gold to-ring-silver text-middle-earth-900 rounded-lg p-6 transform scale-105 border-2 border-ring-gold">
            <h3 className="text-lg font-semibold mb-2">Ranger</h3>
            <p className="text-2xl font-bold mb-4">$59/month</p>
            <p className="text-sm">Ideal for most bachelor parties (8-15 guests)</p>
          </div>
          <div className="bg-middle-earth-700 rounded-lg p-6 border border-middle-earth-600">
            <h3 className="text-lg font-semibold text-ring-silver mb-2">King</h3>
            <p className="text-2xl font-bold text-ring-gold mb-4">$99/month</p>
            <p className="text-sm text-middle-earth-400">Epic adventures for large groups (15+ guests)</p>
          </div>
        </div>
      </section>
    </div>
  )
}