import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Calendar, MapPin, Users, Crown, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { dispatch } = useApp()
  
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    location: '',
    guestCount: '',
    theme: 'fellowship',
    customizationPreferences: []
  })

  const themes = [
    { id: 'fellowship', name: 'Fellowship of the Ring', description: 'Focus on friendship and unity' },
    { id: 'rohan', name: 'Riders of Rohan', description: 'Adventure and courage themes' },
    { id: 'gondor', name: 'Gondor\'s Glory', description: 'Noble and regal experiences' },
    { id: 'shire', name: 'Shire Celebrations', description: 'Cozy and festive atmosphere' }
  ]

  const customizations = [
    'Interactive riddles and puzzles',
    'Physical challenges and games',
    'Trivia competitions',
    'Costume contests',
    'Themed photo opportunities',
    'Musical experiences',
    'Storytelling sessions',
    'Treasure hunts'
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCustomizationToggle = (option) => {
    setFormData(prev => ({
      ...prev,
      customizationPreferences: prev.customizationPreferences.includes(option)
        ? prev.customizationPreferences.filter(item => item !== option)
        : [...prev.customizationPreferences, option]
    }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      handleSubmit()
    }
  }

  const handleSubmit = () => {
    // Create user and event
    const user = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      eventSize: parseInt(formData.guestCount),
      customizationPreferences: formData.customizationPreferences
    }

    const event = {
      id: Date.now().toString(),
      date: formData.eventDate,
      location: formData.location,
      theme: formData.theme,
      guestList: [],
      progress: 0
    }

    dispatch({ type: 'SET_USER', payload: user })
    dispatch({ type: 'SET_CURRENT_EVENT', payload: event })
    
    navigate('/dashboard')
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone
      case 2:
        return formData.eventDate && formData.location && formData.guestCount
      case 3:
        return formData.theme
      default:
        return false
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Progress Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-medieval font-bold text-ring-gold">
          Begin Your Quest
        </h1>
        <div className="flex items-center justify-center space-x-2">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                num <= step ? 'bg-ring-gold text-middle-earth-900' : 'bg-middle-earth-700 text-middle-earth-400'
              }`}>
                {num}
              </div>
              {num < 3 && (
                <div className={`w-16 h-1 ${
                  num < step ? 'bg-ring-gold' : 'bg-middle-earth-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-middle-earth-800 rounded-xl p-8 border border-middle-earth-600">
        {step === 1 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <User className="w-12 h-12 text-ring-gold mx-auto" />
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
                Tell Us About Yourself
              </h2>
              <p className="text-middle-earth-400">
                Let's start with the basics, Fellowship Leader
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-middle-earth-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                  placeholder="Aragorn, Son of Arathorn"
                />
              </div>

              <div>
                <label className="block text-middle-earth-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                  placeholder="ranger@gondor.me"
                />
              </div>

              <div>
                <label className="block text-middle-earth-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Calendar className="w-12 h-12 text-ring-gold mx-auto" />
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
                Event Details
              </h2>
              <p className="text-middle-earth-400">
                When and where shall the fellowship gather?
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-middle-earth-300 mb-2">Event Date</label>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => handleInputChange('eventDate', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-middle-earth-300 mb-2">Location/Venue</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                  placeholder="The Prancing Pony, Bree"
                />
              </div>

              <div>
                <label className="block text-middle-earth-300 mb-2">Number of Guests</label>
                <select
                  value={formData.guestCount}
                  onChange={(e) => handleInputChange('guestCount', e.target.value)}
                  className="w-full px-4 py-3 bg-middle-earth-700 border border-middle-earth-600 rounded-lg text-white focus:border-ring-gold focus:outline-none"
                >
                  <option value="">Select guest count</option>
                  <option value="4-8">4-8 (Intimate Fellowship)</option>
                  <option value="9-15">9-15 (Standard Party)</option>
                  <option value="16-20">16-20 (Large Gathering)</option>
                  <option value="20+">20+ (Epic Celebration)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <Crown className="w-12 h-12 text-ring-gold mx-auto" />
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
                Choose Your Theme
              </h2>
              <p className="text-middle-earth-400">
                Which realm of Middle-earth calls to you?
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => handleInputChange('theme', theme.id)}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                    formData.theme === theme.id
                      ? 'border-ring-gold bg-ring-gold/10 text-ring-gold'
                      : 'border-middle-earth-600 bg-middle-earth-700 text-middle-earth-300 hover:border-ring-gold/50'
                  }`}
                >
                  <h3 className="font-semibold mb-1">{theme.name}</h3>
                  <p className="text-sm opacity-80">{theme.description}</p>
                </button>
              ))}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-ring-gold mb-4">
                Customization Preferences (Optional)
              </h3>
              <div className="grid md:grid-cols-2 gap-2">
                {customizations.map((option) => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.customizationPreferences.includes(option)}
                      onChange={() => handleCustomizationToggle(option)}
                      className="w-4 h-4 rounded border-middle-earth-600 bg-middle-earth-700 text-ring-gold focus:ring-ring-gold"
                    />
                    <span className="text-middle-earth-300 text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-8 border-t border-middle-earth-600">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 bg-middle-earth-700 text-middle-earth-300 rounded-lg hover:bg-middle-earth-600 transition-colors"
            >
              Previous
            </button>
          )}
          
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`ml-auto flex items-center space-x-2 px-6 py-3 rounded-lg transition-all duration-300 ${
              canProceed()
                ? 'bg-ring-gold text-middle-earth-900 hover:glow-ring'
                : 'bg-middle-earth-600 text-middle-earth-500 cursor-not-allowed'
            }`}
          >
            <span>{step === 3 ? 'Complete Quest Setup' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}