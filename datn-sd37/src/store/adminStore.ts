import { ref, computed, reactive, onMounted, onUnmounted } from 'vue'

const activeTab = ref('pos') 
const searchQuery = ref('')
const currentTime = ref('')

onMounted(() => {
  const updateClock = () => {
    const now = new Date()
    const p = (n: number) => n.toString().padStart(2, '0')
    currentTime.value = `${p(now.getHours())}:${p(now.getMinutes())}:${p(now.getSeconds())} - ${p(now.getDate())}/${p(now.getMonth()+1)}/${now.getFullYear()}`
  }
  updateClock()
  const timer = setInterval(updateClock, 1000)
  onUnmounted(() => clearInterval(timer))
})

interface Database {
  products: any[]; promotions: any[]; orders: any[]; customers: any[]; employees: any[]; settings: any[];
  [key: string]: any[];
}

const db = reactive<Database>({
  products: [
    { id: 'SP001', name: 'iPhone 17 Pro Max', itemType: 'Điện thoại', color: 'Đen Titan', feature: '256GB', stock: 15, price: 34990000, status: 'Hoạt động' },
    { id: 'SP002', name: 'Ốp lưng Magsafe Ultra', itemType: 'Phụ kiện', color: 'Trong suốt', feature: 'Chống ố', stock: 99, price: 289000, status: 'Hoạt động' },
    { id: 'SP003', name: 'Củ sạc 20W Fast Charge', itemType: 'Phụ kiện', color: 'Trắng', feature: 'Sạc nhanh', stock: 200, price: 450000, status: 'Hoạt động' },
    { id: 'SP004', name: 'Kính cường lực KingKong', itemType: 'Phụ kiện', color: 'Trong suốt', feature: 'Chống nhìn trộm', stock: 100, price: 150000, status: 'Hoạt động' },
    { id: 'SP005', name: 'Galaxy S24 Ultra AI', itemType: 'Điện thoại', color: 'Xám Titan', feature: '512GB', stock: 8, price: 31990000, status: 'Hoạt động' }
  ],
  promotions: [
    { id: 'GIAM10', name: 'Sale Toàn sàn', discount: 10, maxAmount: 500000, applyTo: 'Tất cả đơn hàng', usageLimit: 50, status: 'Hoạt động' },
    { id: 'PHUKIEN50', name: 'Xả Phụ Kiện', discount: 50, maxAmount: 200000, applyTo: 'Chỉ Phụ kiện', usageLimit: 10, status: 'Hoạt động' },
    { id: 'DTVIP', name: 'Trợ giá ĐT', discount: 5, maxAmount: 2000000, applyTo: 'Chỉ Điện thoại', usageLimit: 5, status: 'Hoạt động' }
  ],
  orders: [], 
  customers: [
    { id: 'CUS01', name: 'Nguyễn Văn Khách', phone: '0901234567', totalSpent: 12000000, status: 'Hoạt động' }
  ], 
  employees: [
    { id: 'NV01', name: 'Nguyễn Trung Hiếu', role: 'Admin', status: 'Hoạt động' }
  ], 
  settings: [
    { id: 'CFG01', name: 'Phí ship mặc định', value: '30000', status: 'Hoạt động' }
  ]
})

const posSearch = ref('')
const cart = ref<any[]>([]) 

const getAvailableStock = (product: any) => {
  const cartItem = cart.value.find(i => i.id === product.id)
  return product.stock - (cartItem ? cartItem.qty : 0)
}

const posFilteredProducts = computed(() => {
  const data = db.products || []
  if(!posSearch.value) return data
  const q = posSearch.value.toLowerCase()
  return data.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.itemType.toLowerCase().includes(q))
})

const addToCart = (product: any) => {
  if (getAvailableStock(product) <= 0) return alert('Sản phẩm đã hết hàng!')
  const existing = cart.value.find(item => item.id === product.id)
  if(existing) existing.qty++
  else cart.value.push({ ...product, qty: 1, voucherId: '' })
}

const increaseQty = (index: number) => {
  const item = cart.value[index]
  const p = db.products.find(prod => prod.id === item.id)
  if (p && getAvailableStock(p) > 0) item.qty++
}
const decreaseQty = (index: number) => {
  if(cart.value[index].qty > 1) cart.value[index].qty--
  else cart.value.splice(index, 1)
}
const removeFromCart = (index: number) => cart.value.splice(index, 1)

const getValidVouchersForItem = (item: any, currentIndex: number) => {
  return db.promotions.filter(v => {
    if (v.status !== 'Hoạt động' || v.usageLimit <= 0) return false
    if (v.applyTo === 'Chỉ Điện thoại' && item.itemType !== 'Điện thoại') return false
    if (v.applyTo === 'Chỉ Phụ kiện' && item.itemType !== 'Phụ kiện') return false
    const isUsedByOthers = cart.value.some((cItem, cIdx) => cIdx !== currentIndex && cItem.voucherId === v.id)
    if (isUsedByOthers) return false
    return true
  })
}

const calculateItemTotal = (item: any) => {
  const rawTotal = item.price * item.qty
  if (!item.voucherId) return rawTotal
  const v = db.promotions.find(p => p.id === item.voucherId)
  if (!v) return rawTotal
  let discount = (rawTotal * v.discount) / 100
  discount = Math.min(discount, v.maxAmount)
  return rawTotal - discount
}

const cartRawTotal = computed(() => cart.value.reduce((sum, item) => sum + (item.price * item.qty), 0))
const cartFinalTotal = computed(() => cart.value.reduce((sum, item) => sum + calculateItemTotal(item), 0))
const cartTotalDiscount = computed(() => cartRawTotal.value - cartFinalTotal.value)

const handleCheckout = () => {
  if(cart.value.length === 0) return alert('Vui lòng thêm sản phẩm vào hóa đơn!')
  
  if (confirm(`Xác nhận thanh toán đơn hàng: ${formatMoney(cartFinalTotal.value)} ?`)) {
    cart.value.forEach(cartItem => {
      const p = db.products.find(prod => prod.id === cartItem.id)
      if (p) p.stock -= cartItem.qty
      if (cartItem.voucherId) {
        const v = db.promotions.find(promo => promo.id === cartItem.voucherId)
        if (v) v.usageLimit -= 1
      }
    })

    db.orders.push({
      id: 'ORD' + Date.now().toString().slice(-4),
      createdAt: new Date().toISOString(),
      customer: 'Khách Lẻ Mua Hàng',
      total: cartFinalTotal.value,
      status: 'Hoàn thành'
    })

    alert(`✅ Tạo đơn thành công! Tồn kho và Voucher đã tự động cập nhật.`)
    cart.value = []
  }
}

const formatMoney = (val: any) => `${(Number(val) || 0).toLocaleString('vi-VN')} ₫`
const formatVNTime = (isoString: string) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return isoString; 
  const pad = (n: number) => n.toString().padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())} ${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

const switchTab = (t: string) => { activeTab.value = t; searchQuery.value = '' }

const menuItems = [
  { id: 'orders', name: 'Hóa đơn', icon: 'bi-receipt' },
  { id: 'products', name: 'Sản phẩm', icon: 'bi-box-seam' },
  { id: 'promotions', name: 'Khuyến mãi', icon: 'bi-ticket-perforated' },
  { id: 'customers', name: 'Khách hàng', icon: 'bi-people' },
  { id: 'employees', name: 'Nhân viên', icon: 'bi-person-badge' }, // Đã đổi thành Nhân viên
  { id: 'settings', name: 'Cài đặt', icon: 'bi-gear' },
]

const pageTitle = computed(() => {
  if(activeTab.value === 'pos') return 'Bán hàng'
  if(activeTab.value === 'dashboard') return 'Tổng quan'
  return menuItems.find(m => m.id === activeTab.value)?.name || 'Quản trị'
})

const dashboardStats = [
  { title: 'Doanh thu', value: '352.4M', icon: 'bi-wallet2' },
  { title: 'Đơn hàng', value: '101', icon: 'bi-receipt-cutoff' },
  { title: 'Khách hàng', value: '12', icon: 'bi-people-fill' },
  { title: 'Sản phẩm', value: '32', icon: 'bi-box-seam' }
]

interface SchemaCol { key: string, label: string, type?: string, options?: string[] }
const schemas: Record<string, SchemaCol[]> = {
  products: [
    { key: 'id', label: 'SKU' }, { key: 'name', label: 'Tên Sản phẩm' }, 
    { key: 'itemType', label: 'Loại', options: ['Điện thoại', 'Phụ kiện'] }, 
    { key: 'color', label: 'Màu' }, { key: 'stock', label: 'Tồn', type: 'number' },
    { key: 'price', label: 'Đơn Giá', type: 'money' }, { key: 'status', label: 'Trạng thái', type: 'status' }
  ],
  promotions: [
    { key: 'id', label: 'Mã Voucher' }, { key: 'name', label: 'Tên CT' },
    { key: 'discount', label: 'Giảm (%)', type: 'percent' }, { key: 'maxAmount', label: 'Giảm tối đa', type: 'money' },
    { key: 'applyTo', label: 'Phạm vi', options: ['Tất cả đơn hàng', 'Chỉ Điện thoại', 'Chỉ Phụ kiện'] },
    { key: 'usageLimit', label: 'Lượt còn', type: 'number' }, { key: 'status', label: 'Trạng thái', type: 'status' }
  ],
  orders: [
    { key: 'id', label: 'Mã Đơn' }, { key: 'createdAt', label: 'Thời gian', type: 'datetime' },
    { key: 'customer', label: 'Khách hàng' }, { key: 'total', label: 'Tổng tiền', type: 'money' },
    { key: 'status', label: 'Trạng thái', type: 'status' }
  ],
  customers: [
    { key: 'id', label: 'Mã KH' }, { key: 'name', label: 'Khách hàng' },
    { key: 'phone', label: 'SĐT' }, { key: 'totalSpent', label: 'Đã mua (VNĐ)', type: 'money' }, { key: 'status', label: 'Trạng thái', type: 'status' }
  ],
  employees: [
    { key: 'id', label: 'Mã NV' }, { key: 'name', label: 'Tên nhân viên' },
    { key: 'role', label: 'Vai trò', options: ['Admin', 'Nhân viên Sale', 'Kho'] }, { key: 'status', label: 'Trạng thái', type: 'status' }
  ],
  settings: [
    { key: 'id', label: 'Mã' }, { key: 'name', label: 'Tên cấu hình' }, { key: 'value', label: 'Giá trị' }, { key: 'status', label: 'Trạng thái', type: 'status' }
  ]
}
const currentSchema = computed(() => schemas[activeTab.value] || [{ key: 'id', label: 'ID' }, { key: 'name', label: 'Tên' }])

const filteredData = computed(() => {
  const data = db[activeTab.value] || []
  if (!searchQuery.value) return data
  const lowerQuery = searchQuery.value.toLowerCase()
  return data.filter(item => Object.values(item).some(val => String(val).toLowerCase().includes(lowerQuery)))
})

const showModal = ref(false)
const modalMode = ref<'add' | 'edit'>('add')
const formData = ref<Record<string, any>>({})

const openModal = (mode: 'add' | 'edit', item: any = null) => {
  modalMode.value = mode
  if (mode === 'edit' && item) {
    formData.value = { ...item }
  } else {
    formData.value = {}
    currentSchema.value.forEach(col => {
      if (col.type === 'number' || col.type === 'money' || col.type === 'percent') formData.value[col.key] = 0
      else if (col.options) formData.value[col.key] = col.options[0] 
      else formData.value[col.key] = ''
    })
    if(activeTab.value !== 'promotions') formData.value.id = `${activeTab.value.charAt(0).toUpperCase()}${Date.now().toString().slice(-4)}`
    formData.value.status = 'Hoạt động'

    if (currentSchema.value.some(col => col.type === 'datetime')) {
      const now = new Date();
      const offset = now.getTimezoneOffset() * 60000;
      const localISOTime = (new Date(now.getTime() - offset)).toISOString().slice(0, 16);
      const dateField = currentSchema.value.find(col => col.type === 'datetime')?.key;
      if (dateField) formData.value[dateField] = localISOTime;
    }
  }
  showModal.value = true
}

const closeModal = () => { showModal.value = false }
const saveData = () => {
  const list = db[activeTab.value as keyof typeof db] as any[]
  if (modalMode.value === 'add') list.push({ ...formData.value })
  else {
    const idx = list.findIndex(i => i.id === formData.value.id)
    if (idx !== -1) list[idx] = { ...formData.value }
  }
  closeModal()
}
const deleteItem = (id: string) => {
  if (confirm('Bạn có chắc chắn muốn xóa dữ liệu này?')) {
    const key = activeTab.value as keyof typeof db
    db[key] = (db[key] as any[]).filter((i:any) => i.id !== id) as any
  }
}