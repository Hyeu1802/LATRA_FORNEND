import { reactive, computed, watch } from 'vue'
import type { Product } from '../data/db'

// Định nghĩa kiểu dữ liệu cho một món hàng trong giỏ (CartItem)
interface CartItem {
  id: number;          // ID của sản phẩm cha
  variantId: number;   // ID của phiên bản (Màu, RAM) - Rất quan trọng!
  name: string;
  price: number;
  image: string;
  color: string;
  ram: string;
  quantity: number;
}

// 1. Khởi tạo dữ liệu từ LocalStorage (Nếu có)
const initialItems: CartItem[] = JSON.parse(localStorage.getItem('latra_cart') || '[]')

export const cartStore = reactive({
  items: initialItems as CartItem[],
  isOpen: false,

  toggleCart() {
    this.isOpen = !this.isOpen
  },

  // 2. Thêm vào giỏ theo Variant (Đúng logic Tuần 2)
  addToCart(item: CartItem) {
    // Tìm xem phiên bản (variantId) này đã có trong giỏ chưa
    const existingItem = this.items.find(i => i.variantId === item.variantId)
    
    if (existingItem) {
      existingItem.quantity += item.quantity
    } else {
      this.items.push({ ...item })
    }
    this.isOpen = true
  },

  // 3. Cập nhật số lượng (Dùng cho nút + / - trong giỏ hàng)
  updateQuantity(variantId: number, change: number) {
    const item = this.items.find(i => i.variantId === variantId)
    if (item) {
      item.quantity += change
      if (item.quantity <= 0) {
        this.removeItem(variantId)
      }
    }
  },

  removeItem(variantId: number) {
    this.items = this.items.filter(item => item.variantId !== variantId)
  },

  clearCart() {
    this.items = []
  }
})

// 4. Tự động lưu vào LocalStorage mỗi khi giỏ hàng thay đổi
watch(
  () => cartStore.items,
  (newItems) => {
    localStorage.setItem('latra_cart', JSON.stringify(newItems))
  },
  { deep: true } // Theo dõi sâu để bắt được sự thay đổi của quantity bên trong
)

// Tính tổng tiền (totalAmount)
export const cartTotal = computed(() => {
  return cartStore.items.reduce((total, item) => total + (item.price * item.quantity), 0)
})

// Tính tổng số lượng
export const cartCount = computed(() => {
  return cartStore.items.reduce((count, item) => count + item.quantity, 0)
})