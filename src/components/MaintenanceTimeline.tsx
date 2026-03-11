'use client'

import { useState, useEffect } from 'react'

interface MaintenanceEvent {
  id: string
  title: string
  date: string
  type: string
  cost?: number
  description: string
}

export default function MaintenanceTimeline({ propertyId }: { propertyId: string }) {
  const [events, setEvents] = useState<MaintenanceEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`/api/maintenance/forecast?propertyId=${propertyId}`)
        const data = await response.json()
        setEvents(data.events || [])
      } catch (error) {
        console.error('Failed to fetch maintenance events:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [propertyId])

  if (loading) return <div>Loading maintenance history...</div>

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-bold mb-4">Maintenance Timeline</h3>
      
      {events.length === 0 ? (
        <p className="text-gray-600">No maintenance records found</p>
      ) : (
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="border-l-4 border-blue-600 pl-4 py-2">
              <div className="font-semibold">{event.title}</div>
              <div className="text-sm text-gray-600">{new Date(event.date).toLocaleDateString()}</div>
              <div className="text-sm">{event.description}</div>
              {event.cost && <div className="text-sm font-medium mt-1">${event.cost.toFixed(2)}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
