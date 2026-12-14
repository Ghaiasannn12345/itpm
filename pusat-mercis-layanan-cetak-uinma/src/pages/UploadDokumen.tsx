import { useState, useRef } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { UploadIcon, FileIcon, CloseIcon, CheckCircleIcon, ChevronRightIcon } from '../components/Icons'

const ALLOWED = ['PDF', 'DOC', 'DOCX', 'JPG', 'JPEG', 'PNG', 'PPT', 'PPTX']

export default function UploadDokumen() {
  const navigate = useNavigate()
  const { setUploadedFile, uploadedFile, showToast } = useApp()
  const [dragging, setDragging] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const simulateUpload = (file: File) => {
    setUploading(true)
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setUploading(false)
          const sizeMB = (file.size / 1024 / 1024).toFixed(1)
          setUploadedFile({ name: file.name, size: `${sizeMB} MB` })
          showToast('Dokumen berhasil diunggah!')
          return 100
        }
        return p + 10
      })
    }, 150)
  }

  const handleFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toUpperCase()
    if (!ALLOWED.includes(ext || '')) {
      showToast('Format file tidak didukung', 'error'); return
    }
    if (file.size > 50 * 1024 * 1024) {
      showToast('File terlalu besar (max 50MB)', 'error'); return
    }
    simulateUpload(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-2xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Upload Dokumen</h1>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Unggah file dokumen yang ingin dicetak atau dijilid</p>

        {/* Drop zone */}
        {!uploadedFile && !uploading && (
          <div
            className="rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all"
            style={{
              border: `2px dashed ${dragging ? '#0F5132' : '#D1D5DB'}`,
              background: dragging ? '#E8F5EE' : 'white',
            }}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: dragging ? '#0F5132' : '#E8F5EE' }}>
              <UploadIcon size={28} style={{ color: dragging ? 'white' : '#0F5132' } as any} />
            </div>
            <p className="text-lg font-semibold mb-2" style={{ color: '#1F2937' }}>
              {dragging ? 'Lepaskan file di sini' : 'Drag & Drop file di sini'}
            </p>
            <p className="text-sm mb-4" style={{ color: '#6B7280' }}>atau klik untuk memilih file</p>
            <span className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white" style={{ background: '#0F5132' }}>
              Pilih File
            </span>
            <input ref={fileRef} type="file" className="hidden" onChange={handleChange}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.ppt,.pptx" />
          </div>
        )}

        {/* Uploading */}
        {uploading && (
          <div className="bg-white rounded-2xl p-8" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#E8F5EE' }}>
                <FileIcon size={24} style={{ color: '#0F5132' } as any} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm" style={{ color: '#1F2937' }}>Mengunggah dokumen...</p>
                <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{progress}%</p>
              </div>
            </div>
            <div className="w-full h-2 rounded-full" style={{ background: '#E5E7EB' }}>
              <div className="h-full rounded-full transition-all duration-150" style={{ width: `${progress}%`, background: '#0F5132' }} />
            </div>
          </div>
        )}

        {/* Uploaded */}
        {uploadedFile && !uploading && (
          <div className="bg-white rounded-2xl p-6" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircleIcon size={20} style={{ color: '#22C55E' } as any} />
              <span className="font-semibold text-sm" style={{ color: '#16A34A' }}>Dokumen berhasil diunggah</span>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#E8F5EE' }}>
                <FileIcon size={24} style={{ color: '#0F5132' } as any} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: '#1F2937' }}>{uploadedFile.name}</p>
                <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{uploadedFile.size} · Siap diproses</p>
              </div>
              <button onClick={() => setUploadedFile(null)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors" style={{ color: '#9CA3AF' }}>
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={() => setUploadedFile(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-gray-50"
                style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>
                Ganti File
              </button>
              <button onClick={() => navigate('/print')} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: '#0F5132' }}>
                Lanjutkan <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="mt-6 bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
          <h3 className="font-semibold mb-3" style={{ color: '#1F2937' }}>Informasi Upload</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Format File', val: 'PDF, DOC, DOCX, JPG, PNG, PPT' },
              { label: 'Ukuran Maksimum', val: '50 MB per file' },
              { label: 'Durasi Upload', val: 'Tergantung koneksi internet' },
              { label: 'Keamanan', val: 'File dienkripsi & dihapus setelah cetak' },
            ].map(i => (
              <div key={i.label}>
                <p className="text-xs font-semibold mb-0.5" style={{ color: '#374151' }}>{i.label}</p>
                <p className="text-xs" style={{ color: '#6B7280' }}>{i.val}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Demo shortcut */}
        {!uploadedFile && !uploading && (
          <button
            onClick={() => simulateUpload(new File([''], 'skripsi_final.pdf', { type: 'application/pdf', lastModified: Date.now() }))}
            className="mt-4 w-full py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-green-50"
            style={{ border: '1px dashed #0F5132', color: '#0F5132' }}
          >
            Demo: Simulasikan upload file
          </button>
        )}
      </div>
      <MobileNav />
    </div>
  )
}
