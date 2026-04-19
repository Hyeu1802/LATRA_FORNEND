<template>
  <div class="product-card mb-4">
    
    <div class="image-container position-relative bg-light rounded-3 mb-3" @click="goToDetail">
      
      <img 
        :src="product.image || 'https://via.placeholder.com/400?text=No+Image'" 
        :alt="product.name" 
        class="w-100 h-100 object-fit-cover" 
      />
      
      <div class="search-icon-btn shadow-sm">
        <i class="bi bi-search fw-bold"></i>
      </div>

      <div class="add-to-cart-wrapper">
        <button class="btn btn-choose-options w-100 rounded-3 fw-medium shadow-sm py-2" @click.stop="addToCart">
          Choose Options
        </button>
      </div>
    </div>

    <div class="product-info">
      <p class="text-muted small mb-1">{{ product.type || product.category || 'Điện thoại' }}</p>
      
      <h3 class="h6 fw-bold text-dark mb-2" style="height: 40px; overflow: hidden;">
        <router-link :to="`/product/${product.id}`" class="text-decoration-none text-dark">
          {{ product.name }}
        </router-link>
      </h3>
      
      <div class="d-flex align-items-center gap-2 mb-2">
        <span class="text-danger fw-bold">${{ formatPrice(product.price) }}</span>
        <span v-if="product.originalPrice" class="text-muted text-decoration-line-through small">
          ${{ formatPrice(product.originalPrice) }}
        </span>
      </div>

      <div class="d-flex gap-1 align-items-center" v-if="product.colors && product.colors.length">
        <div v-for="(color, index) in product.colors.slice(0, 5)" :key="index"
             class="rounded-circle border border-secondary border-opacity-25 shadow-sm"
             :style="{ width: '16px', height: '16px', backgroundColor: getCssColor(color) }">
        </div>
        <span v-if="product.colors.length > 5" class="small text-muted" style="font-size: 11px;">
          +{{ product.colors.length - 5 }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()

// Hàm chuyển hướng khi bấm vào ảnh (thay thế cho thẻ a/router-link)
const goToDetail = () => {
  router.push(`/product/${props.product.id}`)
}

const formatPrice = (price: any) => {
  const num = Number(price);
  return isNaN(num) ? '0.00' : num.toFixed(2);
}

const getCssColor = (colorName: string) => {
  const colorMap: Record<string, string> = {
    'Đen': '#222222', 'Trắng': '#f8f9fa', 
    'Titan Tự Nhiên': '#b0b3b8', 'Xám Titan': '#5a5a5c',
    'Trong suốt': '#e9ecef'
  };
  return colorMap[colorName] || '#cccccc';
}

const addToCart = () => {
  alert(`Đã thêm ${props.product.name} vào giỏ!`);
}
</script>

<style scoped>
/* KHUNG ẢNH */
.image-container {
  aspect-ratio: 1 / 1;
  overflow: hidden;
  cursor: pointer;
}

/* NÚT KÍNH LÚP: Mặc định mờ và thu nhỏ lại */
.search-icon-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 38px;
  height: 38px;
  background-color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.25s ease-in-out;
  z-index: 5;
}

/* NÚT THÊM VÀO GIỎ: Mặc định mờ và tụt xuống dưới */
.add-to-cart-wrapper {
  position: absolute;
  bottom: 16px;
  left: 0;
  width: 100%;
  padding: 0 16px;
  opacity: 0;
  transform: translateY(15px);
  transition: all 0.25s ease-in-out;
  z-index: 5;
}

.btn-choose-options {
  background-color: white;
  color: black;
  border: none;
  font-size: 14px;
}
.btn-choose-options:hover {
  background-color: #f1f1f1;
}

/* HIỆU ỨNG HIỂN THỊ KHI DI CHUỘT VÀO KHUNG ẢNH */
.image-container:hover .search-icon-btn {
  opacity: 1;
  transform: scale(1);
}

.image-container:hover .add-to-cart-wrapper {
  opacity: 1;
  transform: translateY(0);
}
</style>