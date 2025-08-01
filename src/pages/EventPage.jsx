import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Calendar, MapPin, Users, Settings, Crown, Sword, Trophy, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function EventPage() {
  const { eventId } = useParams()
  const { state } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  const event = state.currentEvent?.id === eventId ? state.currentEvent : null

  if (!event) {
    return (
      <div className="text-center py-16">
        <Crown className="w-16 h-16 text-middle-earth-500 mx-auto mb-4" />
        <h1 className="text-2xl font-medieval font-semibold text-middle-earth-400 mb-2">
          Event Not Found
        </h1>
        <p className="text-middle-earth-500">The quest you seek does not exist in this realm.</p>
      </div>
    )
  }

  const completedQuests = state.quests.filter(q => q.completionStatus === 'completed').length
  const totalQuests = state.quests.length
  const progressPercentage = totalQuests > 0 ? (completedQuests / totalQuests) * 100 : 0

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Crown },
    { id: 'quests', name: 'Quests', icon: Sword },
    { id: 'decorations', name: 'Decorations', icon: Trophy },
    { id: 'settings', name: 'Settings', icon: Settings }
  ]

  const questsByStatus = {
    'not-started': state.quests.filter(q => !q.completionStatus || q.completionStatus === 'not-started'),
    'in-progress': state.quests.filter(q => q.completionStatus === 'in-progress'),
    'completed': state.quests.filter(q => q.completionStatus === 'completed')
  }

  const decorationCategories = [
    { name: 'Banners & Flags', items: ['Gondor Banner', 'Rohan Flag', 'Fellowship Banner'] },
    { name: 'Table Settings', items: ['One Ring Centerpiece', 'Elven Candles', 'Hobbit Feast Setup'] },
    { name: 'Wall Decorations', items: ['Middle-earth Map', 'Sword Displays', 'Shield Emblems'] },
    { name: 'Lighting', items: ['Ethereal Glow', 'Torch Effects', 'Starlight Ambiance'] }
  ]

  return (
    <div className="space-y-8">
      {/* Event Header */}
      <div className="bg-middle-earth-800 rounded-xl p-8 border border-ring-gold">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-medieval font-bold text-ring-gold mb-4">
              Bachelor Party Quest
            </h1>
            <div className="grid md:grid-cols-3 gap-6 text-middle-earth-300">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-ring-gold" />
                <div>
                  <p className="font-semibold">Date</p>
                  <p className="text-sm">{new Date(event.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-ring-gold" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-sm">{event.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-ring-gold" />
                <div>
                  <p className="font-semibold">Fellowship Size</p>
                  <p className="text-sm">{state.user?.eventSize} members</p>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Circle */}
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-2">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="stroke-middle-earth-600"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="stroke-ring-gold"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={`${progressPercentage}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-ring-gold">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
            </div>
            <p className="text-sm text-middle-earth-400">Quest Progress</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-middle-earth-600">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-ring-gold text-ring-gold'
                    : 'border-transparent text-middle-earth-400 hover:text-middle-earth-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.name}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="min-h-96">
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Quest Summary */}
            <div className="space-y-6">
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
                Quest Summary
              </h2>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-middle-earth-800 rounded-lg p-4 text-center border border-middle-earth-600">
                  <div className="text-2xl font-bold text-green-400 mb-1">{completedQuests}</div>
                  <p className="text-xs text-middle-earth-400">Completed</p>
                </div>
                <div className="bg-middle-earth-800 rounded-lg p-4 text-center border border-middle-earth-600">
                  <div className="text-2xl font-bold text-blue-400 mb-1">{questsByStatus['in-progress'].length}</div>
                  <p className="text-xs text-middle-earth-400">In Progress</p>
                </div>
                <div className="bg-middle-earth-800 rounded-lg p-4 text-center border border-middle-earth-600">
                  <div className="text-2xl font-bold text-middle-earth-400 mb-1">{questsByStatus['not-started'].length}</div>
                  <p className="text-xs text-middle-earth-400">Remaining</p>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                <h3 className="text-lg font-semibold text-ring-gold mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {state.quests.slice(0, 3).map((quest) => (
                    <div key={quest.id} className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        quest.completionStatus === 'completed' ? 'bg-green-400' : 
                        quest.completionStatus === 'in-progress' ? 'bg-blue-400' : 'bg-middle-earth-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-middle-earth-200 text-sm font-medium">{quest.name}</p>
                        <p className="text-xs text-middle-earth-400">
                          {quest.completionStatus === 'completed' ? 'Completed' : 
                           quest.completionStatus === 'in-progress' ? 'In Progress' : 'Not Started'}
                        </p>
                      </div>
                      <Clock className="w-4 h-4 text-middle-earth-500" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Event Timeline */}
            <div className="space-y-6">
              <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
                Event Timeline
              </h2>
              
              <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-middle-earth-300">
                    <div className="w-8 h-8 bg-ring-gold rounded-full flex items-center justify-center text-middle-earth-900 font-bold text-sm">
                      1
                    </div>
                    <div>
                      <p className="font-semibold">Pre-Quest Gathering</p>
                      <p className="text-sm">Welcome fellowship members, brief on quests</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-middle-earth-300">
                    <div className="w-8 h-8 bg-middle-earth-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      2
                    </div>
                    <div>
                      <p className="font-semibold">Main Quest Phase</p>
                      <p className="text-sm">Complete various challenges and adventures</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-middle-earth-300">
                    <div className="w-8 h-8 bg-middle-earth-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      3
                    </div>
                    <div>
                      <p className="font-semibold">Fellowship Feast</p>
                      <p className="text-sm">Celebrate completed quests with themed dining</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-middle-earth-300">
                    <div className="w-8 h-8 bg-middle-earth-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      4
                    </div>
                    <div>
                      <p className="font-semibold">Victory Celebration</p>
                      <p className="text-sm">Final ceremonies and quest completion rewards</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quests' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
              Quest Management
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {Object.entries(questsByStatus).map(([status, quests]) => (
                <div key={status} className="space-y-4">
                  <h3 className={`text-lg font-semibold capitalize ${
                    status === 'completed' ? 'text-green-400' : 
                    status === 'in-progress' ? 'text-blue-400' : 'text-middle-earth-400'
                  }`}>
                    {status.replace('-', ' ')} ({quests.length})
                  </h3>
                  
                  <div className="space-y-3">
                    {quests.map((quest) => (
                      <div key={quest.id} className="bg-middle-earth-800 rounded-lg p-4 border border-middle-earth-600">
                        <h4 className="font-semibold text-middle-earth-200 mb-2">{quest.name}</h4>
                        <p className="text-sm text-middle-earth-400 mb-3 line-clamp-2">{quest.description}</p>
                        <div className="flex items-center justify-between">
                          <span className={`text-xs px-2 py-1 rounded ${
                            quest.difficulty === 'easy' ? 'bg-green-600 text-green-100' :
                            quest.difficulty === 'medium' ? 'bg-yellow-600 text-yellow-100' :
                            'bg-red-600 text-red-100'
                          }`}>
                            {quest.difficulty}
                          </span>
                          <button className="text-xs text-ring-gold hover:text-ring-silver transition-colors">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {quests.length === 0 && (
                      <div className="text-center py-8 text-middle-earth-500">
                        <p className="text-sm">No quests in this category</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'decorations' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
              Decoration Library
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {decorationCategories.map((category, index) => (
                <div key={index} className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                  <h3 className="text-lg font-semibold text-ring-gold mb-4">{category.name}</h3>
                  <div className="space-y-3">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between p-3 bg-middle-earth-700 rounded">
                        <span className="text-middle-earth-200">{item}</span>
                        <button className="text-xs bg-ring-gold text-middle-earth-900 px-3 py-1 rounded font-medium hover:glow-ring transition-all">
                          Apply
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-medieval font-semibold text-ring-gold">
              Event Settings
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                <h3 className="text-lg font-semibold text-ring-gold mb-4">Event Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-middle-earth-300 mb-2">Event Date</label>
                    <input
                      type="date"
                      value={event.date}
                      className="w-full px-4 py-2 bg-middle-earth-700 border border-middle-earth-600 rounded text-white focus:border-ring-gold focus:outline-none"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-middle-earth-300 mb-2">Location</label>
                    <input
                      type="text"
                      value={event.location}
                      className="w-full px-4 py-2 bg-middle-earth-700 border border-middle-earth-600 rounded text-white focus:border-ring-gold focus:outline-none"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-middle-earth-300 mb-2">Theme</label>
                    <input
                      type="text"
                      value={event.theme}
                      className="w-full px-4 py-2 bg-middle-earth-700 border border-middle-earth-600 rounded text-white focus:border-ring-gold focus:outline-none"
                      readOnly
                    />
                  </div>
                </div>
              </div>

              <div className="bg-middle-earth-800 rounded-lg p-6 border border-middle-earth-600">
                <h3 className="text-lg font-semibold text-ring-gold mb-4">Quest Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-middle-earth-300">Difficulty Level</span>
                    <select className="bg-middle-earth-700 border border-middle-earth-600 rounded px-3 py-1 text-white">
                      <option>Mixed</option>
                      <option>Easy Only</option>
                      <option>Medium Only</option>
                      <option>Hard Only</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-middle-earth-300">Auto-Generate Quests</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-middle-earth-300">Enable Hints</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-middle-earth-300">Quest Notifications</span>
                    <input type="checkbox" className="rounded" defaultChecked />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}