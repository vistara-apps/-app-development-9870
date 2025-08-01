import React, { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Sword, Crown, Shield, CheckCircle, Clock, Play, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function QuestPage() {
  const { questId } = useParams()
  const { state, dispatch } = useApp()
  const [showHint, setShowHint] = useState(false)

  const quest = state.quests.find(q => q.id === questId)

  if (!quest) {
    return <Navigate to="/dashboard" replace />
  }

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'easy': return <Shield className="w-5 h-5 text-green-400" />
      case 'medium': return <Sword className="w-5 h-5 text-yellow-400" />
      case 'hard': return <Crown className="w-5 h-5 text-red-400" />
      default: return <Shield className="w-5 h-5" />
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'hard': return 'text-red-400 bg-red-400/10 border-red-400/20'
      default: return 'text-middle-earth-400 bg-middle-earth-400/10 border-middle-earth-400/20'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'in-progress': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      default: return 'text-middle-earth-400 bg-middle-earth-400/10 border-middle-earth-400/20'
    }
  }

  const handleStartQuest = () => {
    dispatch({
      type: 'UPDATE_QUEST',
      payload: { ...quest, completionStatus: 'in-progress' }
    })
  }

  const handleCompleteQuest = () => {
    dispatch({
      type: 'UPDATE_QUEST',
      payload: { ...quest, completionStatus: 'completed' }
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Quest Header */}
      <div className="bg-middle-earth-800 rounded-xl p-8 border border-ring-gold">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-medieval font-bold text-ring-gold">
                {quest.name}
              </h1>
              <div className={`flex items-center space-x-1 px-3 py-1 rounded-full border ${getDifficultyColor(quest.difficulty)}`}>
                {getDifficultyIcon(quest.difficulty)}
                <span className="text-sm font-medium capitalize">{quest.difficulty}</span>
              </div>
            </div>
            
            <p className="text-middle-earth-300 text-lg leading-relaxed mb-4">
              {quest.description}
            </p>

            <div className="flex items-center space-x-6">
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${getStatusColor(quest.completionStatus)}`}>
                {quest.completionStatus === 'completed' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : quest.completionStatus === 'in-progress' ? (
                  <Clock className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {quest.completionStatus === 'completed' ? 'Completed' : 
                   quest.completionStatus === 'in-progress' ? 'In Progress' : 'Not Started'}
                </span>
              </div>

              <div className="flex items-center space-x-1 text-middle-earth-400">
                <Star className="w-4 h-4" />
                <span className="text-sm">Estimated time: 30-45 minutes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {quest.completionStatus !== 'completed' && (
            <>
              {quest.completionStatus === 'not-started' ? (
                <button
                  onClick={handleStartQuest}
                  className="bg-ring-gold text-middle-earth-900 px-6 py-3 rounded-lg font-semibold hover:glow-ring transition-all duration-300"
                >
                  Begin Quest
                </button>
              ) : (
                <button
                  onClick={handleCompleteQuest}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Mark as Complete
                </button>
              )}
            </>
          )}
          
          <button
            onClick={() => setShowHint(!showHint)}
            className="bg-middle-earth-700 text-middle-earth-300 px-6 py-3 rounded-lg font-semibold hover:bg-middle-earth-600 transition-colors"
          >
            {showHint ? 'Hide Hint' : 'Need a Hint?'}
          </button>
        </div>
      </div>

      {/* Quest Details */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Quest Instructions */}
        <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
          <h2 className="text-xl font-medieval font-semibold text-ring-gold mb-4">
            Quest Instructions
          </h2>
          <div className="space-y-4 text-middle-earth-300">
            <div className="space-y-2">
              <h3 className="font-semibold text-middle-earth-200">Objective:</h3>
              <p>Complete the challenge as described in the quest details above.</p>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold text-middle-earth-200">Rules:</h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>All fellowship members must participate</li>
                <li>Stay true to the spirit of Middle-earth</li>
                <li>Have fun and embrace the adventure!</li>
                <li>Document your journey with photos or videos</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-middle-earth-200">Success Criteria:</h3>
              <p className="text-sm">Quest is complete when all participants have successfully finished the challenge and the group has reflected on the experience together.</p>
            </div>
          </div>
        </div>

        {/* Quest Rewards & Tips */}
        <div className="space-y-6">
          {/* Hint Section */}
          {showHint && (
            <div className="bg-blue-900/30 border border-blue-600 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-300 mb-3 flex items-center">
                <Crown className="w-5 h-5 mr-2" />
                Gandalf's Guidance
              </h3>
              <p className="text-blue-100 text-sm italic">
                "Even the smallest person can change the course of the future. Remember, this quest is about 
                fellowship and friendship. Focus on working together and supporting each other. The journey 
                is more important than the destination."
              </p>
            </div>
          )}

          {/* Rewards */}
          <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
            <h3 className="text-lg font-medieval font-semibold text-ring-gold mb-4">
              Quest Rewards
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-ring-gold rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-middle-earth-900" />
                </div>
                <div>
                  <p className="text-middle-earth-200 font-medium">Fellowship Points</p>
                  <p className="text-sm text-middle-earth-400">Strengthen bonds with your companions</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-ring-silver rounded-full flex items-center justify-center">
                  <Crown className="w-4 h-4 text-middle-earth-900" />
                </div>
                <div>
                  <p className="text-middle-earth-200 font-medium">Achievement Badge</p>
                  <p className="text-sm text-middle-earth-400">Unlock: "{quest.name} Completed"</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-middle-earth-200 font-medium">Memory Created</p>
                  <p className="text-sm text-middle-earth-400">An unforgettable bachelor party moment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Quests */}
          <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
            <h3 className="text-lg font-medieval font-semibold text-ring-gold mb-4">
              Related Quests
            </h3>
            <div className="space-y-3">
              {state.quests
                .filter(q => q.id !== quest.id && q.difficulty === quest.difficulty)
                .slice(0, 3)
                .map((relatedQuest) => (
                <div key={relatedQuest.id} className="flex items-center space-x-3 p-3 bg-middle-earth-700 rounded hover:bg-middle-earth-600 transition-colors">
                  {getDifficultyIcon(relatedQuest.difficulty)}
                  <div className="flex-1">
                    <p className="text-middle-earth-200 font-medium text-sm">{relatedQuest.name}</p>
                    <p className="text-xs text-middle-earth-400 line-clamp-1">{relatedQuest.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}