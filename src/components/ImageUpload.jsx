import { useState, useRef } from 'react'

export default function ImageUpload({ onPhotosUploaded, maxPhotos = 3 }) {
    const [previews, setPreviews] = useState([])
    const fileInputRef = useRef(null)

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files)
        
        // Ensure we don't exceed max photos
        const allowedFiles = files.slice(0, maxPhotos - previews.length)
        if (allowedFiles.length === 0) return

        // Create mock preview URLs (simulates file upload)
        const newPreviews = allowedFiles.map(file => URL.createObjectURL(file))
        
        const updatedPreviews = [...previews, ...newPreviews]
        setPreviews(updatedPreviews)
        
        // Pass the URLs up to parent to store in Context
        if (onPhotosUploaded) {
            onPhotosUploaded(updatedPreviews)
        }
    }

    const removePreview = (index) => {
        const newPreviews = previews.filter((_, i) => i !== index)
        setPreviews(newPreviews)
        if (onPhotosUploaded) {
            onPhotosUploaded(newPreviews)
        }
    }

    return (
        <div style={{ padding: '1rem', border: '2px dashed #cbd5e1', borderRadius: '8px', textAlign: 'center', background: '#f8fafc', marginBottom: '1rem' }}>
            <input 
                type="file" 
                multiple 
                accept="image/*" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                style={{ display: 'none' }} 
            />
            
            <div style={{ marginBottom: '1rem', color: '#64748b' }}>
                📸 <strong>Upload Photos</strong> (Max {maxPhotos})
                <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Upload site imagery to support your submission.</div>
            </div>
            
            <button 
                type="button" 
                onClick={() => fileInputRef.current?.click()}
                disabled={previews.length >= maxPhotos}
                style={{ background: previews.length >= maxPhotos ? '#e2e8f0' : '#3b82f6', color: previews.length >= maxPhotos ? '#94a3b8' : 'white', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '6px', fontWeight: 600, cursor: previews.length >= maxPhotos ? 'not-allowed' : 'pointer' }}
            >
                {previews.length >= maxPhotos ? 'Max Images Reached' : 'Browse Files'}
            </button>

            {previews.length > 0 && (
                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {previews.map((src, idx) => (
                        <div key={idx} style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid #cbd5e1' }}>
                            <img src={src} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <button 
                                type="button" 
                                onClick={() => removePreview(idx)}
                                style={{ position: 'absolute', top: '2px', right: '2px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', cursor: 'pointer' }}
                            >
                                x
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
