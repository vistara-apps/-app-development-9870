import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Users, Sword, Crown, Map, Settings, Plus, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { generateQuests } from '../services/questService'
import LoadingSpinner from '../components/LoadingSpinner'
import Card from '../components/Card'
import Button from '../components/Button'

export default function DashboardPage() {
  const { state, dispatch } = useApp()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (state.currentEvent && state.quests.length === 0) {
      loadQuests()
    }
  }, [state.currentEvent])

  const loadQuests = async () => {
    setLoading(true)
    try {
      const quests = await generateQuests(state.currentEvent, state.user)
      dispatch({ type: 'SET_QUESTS', payload: quests })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to generate quests' })
    } finally {
      setLoading(false)
    }
  }

  const getCompletedQuests = () => {
    return state.quests.filter(quest => quest.completionStatus === 'completed').length
  }

  const getQuestsByDifficulty = (difficulty) => {
    return state.quests.filter(quest => quest.difficulty === difficulty)
  }

  if (loading) {
    return (
      <div className="text-center py-16">
        <LoadingSpinner 
          size="lg" 
          variant="ring" 
          message="Gandalf is preparing your quests..." 
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-medieval font-bold text-ring-gold">
          Welcome back, {state.user?.name}
        </h1>
        <p className="text-middle-earth-300">
          Your fellowship awaits. The realm of Middle-earth is ready for adventure.
        </p>
      </div>

      {/* Current Event Overview */}
      {state.currentEvent && (
        <div className="bg-middle-earth-800 rounded-xl p-8 border border-ring-gold">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold mb-2">
                Current Quest
              </h2>
              <div className="space-y-2 text-middle-earth-300">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(state.currentEvent.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Map className="w-4 h-4" />
                  <span>{state.currentEvent.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>{state.user?.eventSize} Fellowship Members</span>
                </div>
              </div>
            </div>
            <Link
              to={`/event/${state.currentEvent.id}`}
              className="bg-ring-gold text-middle-earth-900 px-6 py-3 rounded-lg font-semibold hover:glow-ring transition-all duration-300"
            >
              Manage Event
            </Link>
          </div>

          {/* Quest Progress */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-ring-gold mb-1">
                {state.quests.length}
              </div>
              <p className="text-middle-earth-400">Total Quests</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-1">
                {getCompletedQuests()}
              </div>
              <p className="text-middle-earth-400">Completed</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-1">
                {Math.round((getCompletedQuests() / state.quests.length) * 100) || 0}%
              </div>
              <p className="text-middle-earth-400">Progress</p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button
          onClick={loadQuests}
          className="bg-middle-earth-800 border border-middle-earth-600 rounded-lg p-6 hover:border-ring-gold transition-all duration-300 group"
        >
          <div className="text-center space-y-3">
            <Sword className="w-8 h-8 text-ring-gold mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-middle-earth-200">Generate New Quests</h3>
            <p className="text-sm text-middle-earth-400">Create fresh adventures for your party</p>
          </div>
        </button>

        <Link
          to="/event/decorations"
          className="bg-middle-earth-800 border border-middle-earth-600 rounded-lg p-6 hover:border-ring-gold transition-all duration-300 group block"
        >
          <div className="text-center space-y-3">
            <Crown className="w-8 h-8 text-ring-gold mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-middle-earth-200">Customize Decorations</h3>
            <p className="text-sm text-middle-earth-400">Transform your venue into Middle-earth</p>
          </div>
        </Link>

        <Link
          to="/audio-visuals"
          className="bg-middle-earth-800 border border-middle-earth-600 rounded-lg p-6 hover:border-ring-gold transition-all duration-300 group block"
        >
          <div className="text-center space-y-3">
            <Star className="w-8 h-8 text-ring-gold mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-middle-earth-200">Audio & Visuals</h3>
            <p className="text-sm text-middle-earth-400">Immersive soundscapes and visuals</p>
          </div>
        </Link>

        <Link
          to="/settings"
          className="bg-middle-earth-800 border border-middle-earth-600 rounded-lg p-6 hover:border-ring-gold transition-all duration-300 group block"
        >
          <div className="text-center space-y-3">
            <Settings className="w-8 h-8 text-ring-gold mx-auto group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-middle-earth-200">Settings</h3>
            <p className="text-sm text-middle-earth-400">Customize your experience</p>
          </div>
        </Link>
      </div>

      {/* Quest Categories */}
      {state.quests.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
            Available Quests
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {['easy', 'medium', 'hard'].map((difficulty) => {
              const quests = getQuestsByDifficulty(difficulty)
              const difficultyColors = {
                easy: 'text-green-400',
                medium: 'text-yellow-400',
                hard: 'text-red-400'
              }
              
              return (
                <div key={difficulty} className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                  <h3 className={`text-lg font-semibold mb-4 capitalize ${difficultyColors[difficulty]}`}>
                    {difficulty} Quests ({quests.length})
                  </h3>
                  <div className="space-y-3">
                    {quests.slice(0, 3).map((quest) => (
                      <Link
                        key={quest.id}
                        to={`/quest/${quest.id}`}
                        className="block p-3 bg-middle-earth-700 rounded hover:bg-middle-earth-600 transition-colors"
                      >
                        <h4 className="font-medium text-middle-earth-200 mb-1">{quest.name}</h4>
                        <p className="text-xs text-middle-earth-400 line-clamp-2">{quest.description}</p>
                        <div className="mt-2">
                          <span className={`inline-block px-2 py-1 rounded text-xs ${
                            quest.completionStatus === 'completed' 
                              ? 'bg-green-600 text-green-100'
                              : quest.completionStatus === 'in-progress'
                              ? 'bg-blue-600 text-blue-100'
                              : 'bg-middle-earth-600 text-middle-earth-300'
                          }`}>
                            {quest.completionStatus || 'not-started'}
                          </span>
                        </div>
                      </Link>
                    ))}
                    {quests.length > 3 && (
                      <p className="text-sm text-middle-earth-400 text-center pt-2">
                        +{quests.length - 3} more quests
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Create New Event */}
      {!state.currentEvent && (
        <div className="text-center py-16">
          <Crown className="w-16 h-16 text-ring-gold mx-auto mb-4" />
          <h2 className="text-2xl font-medieval font-semibold text-ring-gold mb-4">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-middle-earth-400 mb-8 max-w-md mx-auto">
            Create a new bachelor party event and let the Quest Companion guide your fellowship through Middle-earth.
          </p>
          <Link
            to="/onboarding"
            className="inline-flex items-center space-x-2 bg-ring-gold text-middle-earth-900 px-6 py-3 rounded-lg font-semibold hover:glow-ring transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Event</span>
          </Link>
        </div>
      )}
    </div>
  )
}
