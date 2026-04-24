<template>
  <transition name="drawer-slide">
    <!-- 1. Điều khiển đóng mở bằng cartStore.isOpen -->
    <div v-if="cartStore.isOpen" class="cart-drawer-overlay" @click.self="cartStore.toggleCart()">
      <div class="cart-drawer-panel">
        
        <!-- Header -->
        <div class="cart-header">
          <h2>Your cart <span class="item-count">{{ cartCount }}</span></h2>
          <button class="close-btn" @click="cartStore.toggleCart()">&times;</button>
        </div>

        <!-- Reach Goals (Thanh tiến trình quà tặng) -->
        <div class="cart-goals">
          <p class="goals-title">Reach goals & win rewards</p>
          <div class="goals-progress">
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: progressPercentage + '%' }"></div>
              <div class="progress-milestones">
                <div class="milestone-item" :class="{ reached: cartTotal >= 50 }">
                  <span class="milestone-icon">★</span>
                  <span class="milestone-label">FREE Cable</span>
                </div>
                <div class="milestone-item" :class="{ reached: cartTotal >= 100 }">
                  <span class="milestone-icon">★</span>
                  <span class="milestone-label">FREE Wall Charger</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Danh sách sản phẩm -->
        <div class="cart-items-list">
          <div v-if="cartStore.items.length === 0" class="text-center py-20 text-gray-400">
            Your cart is empty.
          </div>

          <div v-for="item in cartStore.items" :key="item.variantId" class="cart-item">
            <div class="item-image">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="item-details">
              <div class="flex justify-between items-start">
                <p class="item-name">{{ item.name }}</p>
                <!-- Nút xóa (X) ở góc phải item như ảnh 3 -->
                <button class="remove-item-btn" @click="cartStore.removeItem(item.variantId)">&times;</button>
              </div>
              <p class="item-variant">{{ item.color }} / {{ item.ram }}</p>
              <div class="item-price">
                <span class="current-price">${{ item.price.toFixed(2) }}</span>
              </div>
              <div class="item-controls">
                <div class="quantity-control">
                  <button @click="cartStore.updateQuantity(item.variantId, -1)">-</button>
                  <span class="quantity">{{ item.quantity }}</span>
                  <button @click="cartStore.updateQuantity(item.variantId, 1)">+</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="cart-footer">
          <div class="estimated-total">
            <span>Estimated total</span>
            <span class="total-price">${{ cartTotal.toFixed(2) }} USD</span>
          </div>
          <p class="taxes-shipping-info">Taxes and Shipping calculated at checkout</p>
          <div class="footer-actions">
            <!-- ĐÃ ĐỔI THÀNH VIEW CART THEO ẢNH 3 -->
            <button class="view-cart-btn" @click="goToCart">View Cart</button>
            <button class="check-out-btn" @click="goToCheckout">Check Out</button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { cartStore, cartTotal, cartCount } from '@/store/cartStore'; 
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter(); 

// Hàm chuyển sang trang Giỏ hàng đầy đủ
const goToCart = () => {
  cartStore.isOpen = false;
  router.push('/cart'); 
};

// Hàm chuyển sang trang Thanh toán
const goToCheckout = () => {
  cartStore.isOpen = false;
  router.push('/checkout');
};

const progressPercentage = computed(() => {
  if (cartTotal.value >= 100) return 100;
  return Math.min((cartTotal.value / 100) * 100, 100);
});
</script>

<style scoped>
/* Giữ nguyên các style cũ của bạn và kiểm tra nút view-cart-btn */
.cart-drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  justify-content: flex-end;
}

.cart-drawer-panel {
  width: 100%;
  max-width: 420px;
  height: 100%;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
}

.cart-header { padding: 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; }
.cart-header h2 { margin: 0; font-size: 1.5rem; font-weight: bold; }

/* Badge số lượng màu đen như ảnh 3 */
.item-count { 
  background-color: #000; 
  color: #fff; 
  padding: 2px 10px; 
  border-radius: 20px; 
  font-size: 0.9rem; 
  margin-left: 5px;
}

.close-btn { background: none; border: none; font-size: 2rem; cursor: pointer; color: #333; }

.cart-items-list { flex: 1; overflow-y: auto; padding: 20px; }
.cart-item { display: flex; gap: 15px; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #f8f8f8; }
.item-image { width: 90px; height: 90px; border: 1px solid #eee; border-radius: 8px; overflow: hidden; }
.item-image img { width: 100%; height: 100%; object-fit: cover; }

.item-details { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.item-name { font-weight: 600; font-size: 1rem; color: #000; }
.item-variant { color: #888; font-size: 0.85rem; }

.remove-item-btn { background: none; border: none; color: #333; font-size: 1.5rem; cursor: pointer; line-height: 1; }

.cart-footer { padding: 20px; border-top: 1px solid #eee; background-color: #fff; }
.estimated-total { display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem; margin-bottom: 5px; color: #000; }
.taxes-shipping-info { font-size: 0.8rem; color: #666; margin-bottom: 20px; text-decoration: underline; cursor: pointer; }

.footer-actions { display: flex; gap: 12px; }
.view-cart-btn, .check-out-btn { flex: 1; padding: 16px; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 1rem; transition: 0.2s; }

/* Nút View Cart màu xám nhẹ/trắng */
.view-cart-btn { background-color: #f1f1f1; color: #000; }
.view-cart-btn:hover { background-color: #e5e5e5; }

/* Nút Check Out màu đen */
.check-out-btn { background-color: #000; color: #fff; }
.check-out-btn:hover { opacity: 0.8; }

.drawer-slide-enter-active, .drawer-slide-leave-active { transition: all 0.3s ease; }
.drawer-slide-enter-from, .drawer-slide-leave-to { transform: translateX(100%); }
</style>