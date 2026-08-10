import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

const INITIAL_PROJECTS = [
    { id: 'P01', name: 'Pune Metro Line 3', state: 'Maharashtra', district: 'Pune', budget: '₹8,313Cr', timeline: 'Mar 2025 - Dec 2026', contractorId: 'C1', contractorName: 'ABC Constructions', govtPhase: 'Execution', progress: 45, status: 'On Track' },
    { id: 'P02', name: 'Katraj Flyover Upgrade', state: 'Maharashtra', district: 'Pune', budget: '₹140Cr', timeline: 'Jan 2025 - Aug 2026', contractorId: 'C2', contractorName: 'BuildCorp India', govtPhase: 'Execution', progress: 30, status: 'Delayed' },
    { id: 'P03', name: 'Nashik Road Widening', state: 'Maharashtra', district: 'Nashik', budget: '₹18.2Cr', timeline: 'Jun 2024 - Dec 2025', contractorId: 'C1', contractorName: 'ABC Constructions', govtPhase: 'Execution', progress: 80, status: 'Flagged' },
    { id: 'P04', name: 'Lucknow Metro Phase 2', state: 'Uttar Pradesh', district: 'Lucknow', budget: '₹4,500Cr', timeline: 'Jan 2026 - Dec 2028', contractorId: null, contractorName: 'Unassigned', govtPhase: 'Approval', progress: 0, status: 'On Track' },
]

const INITIAL_CONTRACTORS = [
    { id: 'C1', name: 'ABC Constructions', experience: '15 Years', rating: 4.2, completedProjects: 24, email: 'contact@abcconstructions.com' },
    { id: 'C2', name: 'BuildCorp India', experience: '8 Years', rating: 3.8, completedProjects: 12, email: 'info@buildcorp.in' },
]

export function DataProvider({ children }) {
    const [projects, setProjects] = useState(INITIAL_PROJECTS)
    const [contractors, setContractors] = useState(INITIAL_CONTRACTORS)
    const [feedbacks, setFeedbacks] = useState([
        { id: 1, projectId: 'P01', citizenId: 'Cit1', text: 'Work is progressing steadily but causing traffic jams.', images: [], timestamp: new Date().toISOString() }
    ])
    const [materialLogs, setMaterialLogs] = useState([
        { id: 1, projectId: 'P01', contractorId: 'C1', item: 'TMT Steel 500 Tons', cost: 42500000, status: 'Cleared', timestamp: new Date().toISOString() }
    ])
    const [progressUpdates, setProgressUpdates] = useState([])

    // Actions
    const addFeedback = (feedback) => {
        setFeedbacks([...feedbacks, { ...feedback, id: Date.now(), timestamp: new Date().toISOString() }])
    }

    const addMaterialLog = (log) => {
        // Mock AI verification simulation
        const status = log.cost > 5000000 ? 'Flagged - Anomaly detected' : 'Waiting AI Verification'
        setMaterialLogs([...materialLogs, { ...log, id: Date.now(), status, timestamp: new Date().toISOString() }])
    }

    const addProgressUpdate = (update) => {
        setProgressUpdates([...progressUpdates, { ...update, id: Date.now(), timestamp: new Date().toISOString() }])
        // Update project progress
        if (update.progress) {
            setProjects(projects.map(p => p.id === update.projectId ? { ...p, progress: parseInt(update.progress) } : p))
        }
    }

    const rateContractor = (contractorId, newRating) => {
        // Simplified raw override for prototyping
        setContractors(contractors.map(c => c.id === contractorId ? { ...c, rating: newRating } : c))
    }

    return (
        <DataContext.Provider value={{
            projects,
            contractors,
            feedbacks,
            materialLogs,
            progressUpdates,
            addFeedback,
            addMaterialLog,
            addProgressUpdate,
            rateContractor
        }}>
            {children}
        </DataContext.Provider>
    )
}

export function useData() {
    return useContext(DataContext)
}
