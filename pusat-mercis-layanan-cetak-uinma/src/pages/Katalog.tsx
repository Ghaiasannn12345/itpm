import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Navbar, MobileNav } from '../components/Navbar'
import { SearchIcon, FilterIcon, StarIcon, ChevronDownIcon } from '../components/Icons'

const ALL_PRODUCTS = [
  { id: 1, name: 'Kaos UINMA Premium', price: 95000, cat: 'Pakaian', stock: true, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&auto=format', rating: 4.8, sold: 234 },
  { id: 2, name: 'Kaos UINMA Classic', price: 75000, cat: 'Pakaian', stock: true, img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=300&fit=crop&auto=format', rating: 4.6, sold: 189 },
  { id: 3, name: 'Hoodie UINMA', price: 195000, cat: 'Pakaian', stock: false, img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=300&fit=crop&auto=format', rating: 4.9, sold: 98 },
  { id: 4, name: 'Topi Snapback UINMA', price: 75000, cat: 'Aksesoris', stock: true, img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=300&fit=crop&auto=format', rating: 4.8, sold: 187 },
  { id: 5, name: 'Totebag Canvas UINMA', price: 55000, cat: 'Aksesoris', stock: true, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&auto=format', rating: 4.7, sold: 312 },
  { id: 6, name: 'Lanyard UINMA', price: 25000, cat: 'Aksesoris', stock: true, img: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=400&h=300&fit=crop&auto=format', rating: 4.5, sold: 423 },
  { id: 7, name: 'Pulpen Set UINMA', price: 35000, cat: 'Alat Tulis', stock: true, img: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=300&fit=crop&auto=format', rating: 4.6, sold: 267 },
  { id: 8, name: 'Notebook Hard Cover', price: 45000, cat: 'Alat Tulis', stock: true, img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&h=300&fit=crop&auto=format', rating: 4.7, sold: 198 },
  { id: 9, name: 'Stiker Pack UINMA', price: 15000, cat: 'Merchandise UINMA', stock: true, img: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=400&h=300&fit=crop&auto=format', rating: 4.4, sold: 512 },
  { id: 10, name: 'Mug UINMA', price: 65000, cat: 'Merchandise UINMA', stock: false, img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop&auto=format', rating: 4.8, sold: 143 },
  { id: 11, name: 'Pin Set UINMA (5 pcs)', price: 35000, cat: 'Merchandise UINMA', stock: true, img: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=300&fit=crop&auto=format', rating: 4.6, sold: 156 },
  { id: 12, name: 'Kemeja UINMA Formal', price: 145000, cat: 'Pakaian', stock: true, img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop&auto=format', rating: 4.9, sold: 67 },
]

const CATS = ['Semua', 'Pakaian', 'Aksesoris', 'Alat Tulis', 'Merchandise UINMA']
const SORTS = ['Terbaru', 'Harga Termurah', 'Harga Termahal', 'Terlaris', 'Rating Tertinggi']
const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export default function Katalog() {
  const navigate = useNavigate()
  const [cat, setCat] = useState('Semua')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('Terbaru')
  const [showSort, setShowSort] = useState(false)
  const [onlyStock, setOnlyStock] = useState(false)

  let products = ALL_PRODUCTS
  if (cat !== 'Semua') products = products.filter(p => p.cat === cat)
  if (search) products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
  if (onlyStock) products = products.filter(p => p.stock)
  if (sort === 'Harga Termurah') products = [...products].sort((a, b) => a.price - b.price)
  if (sort === 'Harga Termahal') products = [...products].sort((a, b) => b.price - a.price)
  if (sort === 'Terlaris') products = [...products].sort((a, b) => b.sold - a.sold)
  if (sort === 'Rating Tertinggi') products = [...products].sort((a, b) => b.rating - a.rating)

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Katalog Merchandise</h1>
          <p className="text-sm" style={{ color: '#6B7280' }}>Temukan produk merchandise kampus UINMA pilihanmu</p>
        </div>

        {/* Search & Filter bar */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex-1 min-w-64 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><SearchIcon size={18} /></span>
            <input
              type="text"
              placeholder="Cari merchandise..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none transition-all bg-white"
              style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
              onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.08)' }}
              onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
            />
          </div>
          <div className="relative">
            <button
              onClick={() => setShowSort(s => !s)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm bg-white transition-colors hover:bg-gray-50"
              style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
            >
              <FilterIcon size={16} style={{ color: '#6B7280' } as any} />
              {sort}
              <ChevronDownIcon size={16} style={{ color: '#6B7280', transform: showSort ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' } as any} />
            </button>
            {showSort && (
              <div className="absolute top-full right-0 mt-1 bg-white rounded-lg z-20 py-1 min-w-44" style={{ border: '1px solid #E5E7EB', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
                {SORTS.map(s => (
                  <button key={s} onClick={() => { setSort(s); setShowSort(false) }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors"
                    style={{ color: s === sort ? '#0F5132' : '#1F2937', fontWeight: s === sort ? 600 : 400 }}>
                    {s === sort && '✓ '}{s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <label className="flex items-center gap-2 cursor-pointer px-4 py-2.5 rounded-lg bg-white text-sm" style={{ border: '1px solid #E5E7EB' }}>
            <input type="checkbox" checked={onlyStock} onChange={e => setOnlyStock(e.target.checked)} className="accent-green-800 w-4 h-4" />
            <span style={{ color: '#6B7280' }}>Stok tersedia</span>
          </label>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className="shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: cat === c ? '#0F5132' : 'white',
                color: cat === c ? 'white' : '#6B7280',
                border: `1px solid ${cat === c ? '#0F5132' : '#E5E7EB'}`,
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm" style={{ color: '#6B7280' }}>{products.length} produk ditemukan</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📦</div>
            <p className="font-medium" style={{ color: '#1F2937' }}>Produk tidak ditemukan</p>
            <p className="text-sm mt-1" style={{ color: '#6B7280' }}>Coba kata kunci atau kategori lain</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map(p => (
              <button
                key={p.id}
                onClick={() => navigate(`/produk/${p.id}`)}
                className="bg-white rounded-xl overflow-hidden text-left transition-all hover:shadow-md group"
                style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
              >
                <div className="relative overflow-hidden" style={{ background: '#E8F5EE' }}>
                  <img src={p.img} alt={p.name} className="w-full h-44 object-cover transition-transform duration-300 group-hover:scale-105" />
                  {!p.stock && (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.4)' }}>
                      <span className="bg-white text-xs font-semibold px-3 py-1 rounded-full" style={{ color: '#EF4444' }}>Stok Habis</span>
                    </div>
                  )}
                  {p.stock && (
                    <span className="absolute top-2 right-2 text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: '#E8F5EE', color: '#0F5132' }}>Tersedia</span>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs mb-1 font-medium" style={{ color: '#9CA3AF' }}>{p.cat}</p>
                  <p className="font-semibold text-sm leading-snug mb-1" style={{ color: '#1F2937' }}>{p.name}</p>
                  <div className="flex items-center gap-1 mb-2">
                    <StarIcon size={12} style={{ color: '#FBBF24' } as any} />
                    <span className="text-xs" style={{ color: '#6B7280' }}>{p.rating} · {p.sold} terjual</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-sm" style={{ color: '#0F5132' }}>{fmt(p.price)}</p>
                    <span className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background: '#E8F5EE', color: '#0F5132' }}>Detail</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      <MobileNav />
    </div>
  )
}
