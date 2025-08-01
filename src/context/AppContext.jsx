import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  currentEvent: null,
  quests: [],
  decorations: [],
  loading: false,
  error: null
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_CURRENT_EVENT':
      return { ...state, currentEvent: action.payload }
    case 'SET_QUESTS':
      return { ...state, quests: action.payload }
    case 'UPDATE_QUEST':
      return {
        ...state,
        quests: state.quests.map(quest =>
          quest.id === action.payload.id ? { ...quest, ...action.payload } : quest
        )
      }
    case 'SET_DECORATIONS':
      return { ...state, decorations: action.payload }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('questCompanionUser')
    if (savedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(savedUser) })
    }
  }, [])

  // Save user data to localStorage whenever user changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('questCompanionUser', JSON.stringify(state.user))
    }
  }, [state.user])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}