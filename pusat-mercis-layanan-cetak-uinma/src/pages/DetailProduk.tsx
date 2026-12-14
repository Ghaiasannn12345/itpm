import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { ChevronLeftIcon, CartIcon, StarIcon, CheckCircleIcon, PlusIcon, MinusIcon } from '../components/Icons'

const PRODUCTS: Record<string, any> = {
  '1': { id: 1, name: 'Kaos UINMA Premium', price: 95000, cat: 'Pakaian', stock: 48, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=500&fit=crop&auto=format', rating: 4.8, sold: 234, desc: 'Kaos berkualitas tinggi dengan bahan cotton combed 30s yang nyaman dipakai sehari-hari. Tersedia dalam berbagai pilihan warna dan ukuran. Cocok untuk aktivitas kampus maupun sehari-hari.', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  '2': { id: 2, name: 'Kaos UINMA Classic', price: 75000, cat: 'Pakaian', stock: 32, img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=500&fit=crop&auto=format', rating: 4.6, sold: 189, desc: 'Kaos UINMA edisi klasik dengan desain logo yang elegan. Bahan cotton yang lembut dan tahan lama.', sizes: ['S', 'M', 'L', 'XL'] },
  '3': { id: 3, name: 'Hoodie UINMA', price: 195000, cat: 'Pakaian', stock: 0, img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&h=500&fit=crop&auto=format', rating: 4.9, sold: 98, desc: 'Hoodie premium dengan bahan fleece tebal. Hangat dan stylish untuk aktivitas kampus.', sizes: ['M', 'L', 'XL'] },
  '4': { id: 4, name: 'Topi Snapback UINMA', price: 75000, cat: 'Aksesoris', stock: 24, img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=500&fit=crop&auto=format', rating: 4.8, sold: 187, desc: 'Topi snapback dengan desain UINMA yang keren. Adjustable size, cocok untuk semua kepala.', sizes: ['Free Size'] },
  '5': { id: 5, name: 'Totebag Canvas UINMA', price: 55000, cat: 'Aksesoris', stock: 67, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=500&fit=crop&auto=format', rating: 4.7, sold: 312, desc: 'Totebag canvas tebal dengan sablon logo UINMA. Kapasitas besar, cocok untuk bawa laptop dan buku kuliah.', sizes: ['Free Size'] },
  '6': { id: 6, name: 'Lanyard UINMA', price: 25000, cat: 'Aksesoris', stock: 120, img: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=600&h=500&fit=crop&auto=format', rating: 4.5, sold: 423, desc: 'Lanyard ID card dengan logo UINMA. Bahan polyester berkualitas dengan kait metal.', sizes: ['Free Size'] },
}

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export default function DetailProduk() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, showToast } = useApp()
  const product = PRODUCTS[id || '1'] || PRODUCTS['1']

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, qty, type: 'merchandise', img: product.img, size: selectedSize })
    setAdded(true)
    showToast(`${product.name} ditambahkan ke keranjang!`)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, qty, type: 'merchandise', img: product.img, size: selectedSize })
    navigate('/keranjang')
  }

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm" style={{ color: '#6B7280' }}>
          <button onClick={() => navigate('/katalog')} className="flex items-center gap-1 hover:text-green-800 transition-colors">
            <ChevronLeftIcon size={16} /> Katalog
          </button>
          <span>/</span>
          <span style={{ color: '#1F2937' }}>{product.cat}</span>
          <span>/</span>
          <span style={{ color: '#0F5132', fontWeight: 500 }}>{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Image */}
          <div>
            <div className="rounded-2xl overflow-hidden" style={{ background: '#E8F5EE', border: '1px solid #E5E7EB' }}>
              <img src={product.img} alt={product.name} className="w-full h-96 object-cover" />
            </div>
            {product.stock === 0 && (
              <div className="mt-3 px-4 py-3 rounded-xl text-sm font-medium text-center" style={{ background: '#FEF2F2', color: '#DC2626', border: '1px solid #FCA5A5' }}>
                Stok habis — hubungi kami untuk pre-order
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#E8F5EE', color: '#0F5132' }}>{product.cat}</span>
            <h1 className="text-2xl font-bold mt-3 mb-2" style={{ color: '#1F2937' }}>{product.name}</h1>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <StarIcon key={i} size={16} style={{ color: i <= Math.round(product.rating) ? '#FBBF24' : '#E5E7EB' } as any} />
                ))}
                <span className="text-sm font-medium ml-1" style={{ color: '#1F2937' }}>{product.rating}</span>
              </div>
              <span className="text-sm" style={{ color: '#6B7280' }}>{product.sold} terjual</span>
              <span className="text-sm font-medium" style={{ color: product.stock > 0 ? '#22C55E' : '#EF4444' }}>
                {product.stock > 0 ? `Stok: ${product.stock}` : 'Stok Habis'}
              </span>
            </div>

            <p className="text-3xl font-bold mb-5" style={{ color: '#0F5132' }}>{fmt(product.price)}</p>

            <p className="text-sm leading-relaxed mb-6" style={{ color: '#6B7280' }}>{product.desc}</p>

            {/* Size */}
            <div className="mb-5">
              <p className="text-sm font-semibold mb-2" style={{ color: '#374151' }}>Ukuran</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s: string) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{
                      border: `1.5px solid ${selectedSize === s ? '#0F5132' : '#E5E7EB'}`,
                      background: selectedSize === s ? '#E8F5EE' : 'white',
                      color: selectedSize === s ? '#0F5132' : '#6B7280',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="mb-6">
              <p className="text-sm font-semibold mb-2" style={{ color: '#374151' }}>Jumlah</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-100" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                  <MinusIcon size={16} />
                </button>
                <span className="w-12 text-center font-semibold" style={{ color: '#1F2937' }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock || 1, q + 1))} className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-gray-100" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                  <PlusIcon size={16} />
                </button>
                <span className="text-sm ml-2" style={{ color: '#9CA3AF' }}>Total: {fmt(product.price * qty)}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ border: '1.5px solid #0F5132', color: '#0F5132', background: added ? '#E8F5EE' : 'white' }}
              >
                {added ? <CheckCircleIcon size={18} /> : <CartIcon size={18} />}
                {added ? 'Ditambahkan!' : 'Tambah ke Keranjang'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: '#0F5132' }}
              >
                Beli Sekarang
              </button>
            </div>

            {/* Info box */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { icon: '🚚', label: 'Gratis Ongkir', sub: 'Ambil di kampus' },
                { icon: '🔄', label: 'Bisa Tukar', sub: 'Jika cacat produk' },
                { icon: '✅', label: 'Produk Resmi', sub: 'Bergaransi kualitas' },
              ].map(i => (
                <div key={i.label} className="text-center p-3 rounded-lg" style={{ background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
                  <p className="text-xl mb-1">{i.icon}</p>
                  <p className="text-xs font-semibold" style={{ color: '#1F2937' }}>{i.label}</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>{i.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
