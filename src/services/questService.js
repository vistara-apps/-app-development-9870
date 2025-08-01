import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateQuests(event, user) {
  try {
    const prompt = `Generate 6 creative Lord of the Rings-themed bachelor party quests for an event with the following details:
    - Date: ${event.date}
    - Location: ${event.location}
    - Theme: ${event.theme}
    - Guest count: ${user.eventSize}
    - Customization preferences: ${user.customizationPreferences.join(', ')}

    Create 2 easy, 2 medium, and 2 hard difficulty quests. Each quest should be fun, engaging, and appropriate for a bachelor party while staying true to LOTR themes.

    Return as JSON array with this format:
    [{
      "id": "quest-1",
      "name": "Quest Name",
      "description": "Detailed description of the quest and what participants need to do",
      "difficulty": "easy|medium|hard",
      "completionStatus": "not-started"
    }]

    Make the quests interactive, memorable, and suitable for the group size. Focus on teamwork, friendship, and fun adventures.`

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    })

    const content = completion.choices[0].message.content
    const jsonStart = content.indexOf('[')
    const jsonEnd = content.lastIndexOf(']') + 1
    const jsonString = content.substring(jsonStart, jsonEnd)
    
    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Error generating quests:', error)
    
    // Fallback quests if API fails
    return [
      {
        id: "quest-1",
        name: "The Fellowship Riddle Challenge",
        description: "Work together to solve a series of riddles inspired by Middle-earth. Each fellowship member must contribute to finding the solution to unlock the next challenge.",
        difficulty: "easy",
        completionStatus: "not-started"
      },
      {
        id: "quest-2", 
        name: "Shire Feast Preparation",
        description: "Prepare and share a themed meal together, with each person contributing a dish inspired by Hobbit cuisine. Tell stories and share memories while dining.",
        difficulty: "easy",
        completionStatus: "not-started"
      },
      {
        id: "quest-3",
        name: "The Mines of Moria Escape Room",
        description: "Navigate through a challenging puzzle scenario where your group must work together to 'escape' from the Mines of Moria using teamwork and problem-solving.",
        difficulty: "medium", 
        completionStatus: "not-started"
      },
      {
        id: "quest-4",
        name: "Rohan Horse Race Challenge",
        description: "Participate in a series of physical challenges that test speed, agility, and coordination. Embrace the spirit of the Riders of Rohan in friendly competition.",
        difficulty: "medium",
        completionStatus: "not-started"
      },
      {
        id: "quest-5",
        name: "The One Ring Bearer's Trial",
        description: "One member volunteers to be the 'ring bearer' and must complete a complex challenge while the others act as their fellowship, providing support and guidance.",
        difficulty: "hard",
        completionStatus: "not-started"
      },
      {
        id: "quest-6",
        name: "Battle of Helm's Deep Strategy",
        description: "Plan and execute a complex team strategy challenge that requires leadership, communication, and tactical thinking. Defend your 'fortress' against overwhelming odds.",
        difficulty: "hard",
        completionStatus: "not-started"
      }
    ]
  }
}