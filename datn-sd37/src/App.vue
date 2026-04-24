<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/layout/Header.vue' 
import Footer from './components/layout/Footer.vue'
import CartDrawer from './components/cart/CartDrawer.vue';
import { cartStore } from '@/store/cartStore';

const route = useRoute()
const isCartOpen = ref(false)

// Biến kiểm tra trang Admin để ẩn Header/Footer
const isAdminPage = computed(() => {
  return route.path.toLowerCase().startsWith('/admin')
})

const testAddProduct = () => {
  cartStore.addToCart({
    id: 1,
    variantId: 101, // ID phiên bản
    name: "iPhone 17 Pro Max",
    price: 1000,
    image: "https://img.icons8.com/fluency/100/iphone.png",
    color: "Titan tự nhiên",
    ram: "256GB",
    quantity: 1
  });
};
// --- QUẢN LÝ GIỎ HÀNG ---

const cartItems = ref([
  {
    id: 1,
    imageUrl: 'https://placehold.co/100x100/f0f0f0/333333?text=Cable', 
    name: '3.3ft USB-C Cable',
    variant: 'Black',
    originalPrice: 15.00,
    currentPrice: 0.00, 
    quantity: 1,
  },
  {
    id: 2,
    imageUrl: 'https://placehold.co/100x100/f0f0f0/333333?text=Car+Mount',
    name: 'Magnetic Wireless Car Charging Mount',
    variant: '', 
    originalPrice: 44.00,
    currentPrice: 44.00,
    quantity: 1,
  }
])

// Hàm mở/đóng giỏ hàng
const toggleCart = () => {
  isCartOpen.value = !isCartOpen.value
}

// Hàm xử lý tăng giảm số lượng
const handleUpdateQuantity = (payload: { index: number, change: number }) => {
  const { index, change } = payload
  if (cartItems.value[index]) {
    const newQty = cartItems.value[index].quantity + change
    if (newQty > 0) {
      cartItems.value[index].quantity = newQty
    }
  }
}

// Hàm xử lý xóa sản phẩm
const handleRemoveItem = (index: number) => {
  cartItems.value.splice(index, 1)
}
</script>

<template>
  <Header v-if="!isAdminPage" @open-cart="toggleCart" />

  <main>
    <router-view />
  </main>

  <CartDrawer 
    :is-open="isCartOpen" 
    :cart-items="cartItems"
    @close="isCartOpen = false"
    @update-quantity="handleUpdateQuantity"
    @remove-item="handleRemoveItem"
  />

  <Footer v-if="!isAdminPage" />
</template>

<style>
/* Reset cơ bản để giao diện không bị lệch */
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>