<!-- <template>
  <div class="container mt-5 text-center">
    <h1 class="fw-bold">Trang Chủ LATRA</h1>
    <p class="text-muted">Xin chào! Hãy chọn "Cases > Apple iPhone 17 Pro Max" trên menu để xem thử.</p>
    
    <div class="mt-4">
      <img src="https://placehold.co/800x400/f8f9fa/333333?text=Banner+Trang+Chủ" alt="Banner" class="img-fluid rounded shadow-sm">
    </div>
  </div>
</template>

<script setup lang="ts">
// Logic trang chủ ở đây
</script> -->

<template>
  <div class="home-view">
    <button @click="testAddProduct" class="btn btn-primary m-5">
   BẤM ĐỂ MUA THỬ 1 CÁI IPHONE
</button>
    <HeroBanner />
    <FeatureSection />
  </div>
</template>

<script setup lang="ts">
import { cartStore } from '@/store/cartStore';
import HeroBanner from '../components/home/HeroBanner.vue'
import FeatureSection from '../components/home/FeatureSection.vue'

const testAddProduct = () => {
  console.log("Đang bấm mua thử..."); 

   cartStore.addToCart({
    id: 1,
    variantId: 101,
    name: "iPhone 17 Pro Max",
    price: 1299,
    image: "https://img.icons8.com/fluency/100/iphone.png",
    color: "Titan",
    ram: "256GB",
    quantity: 1
  });

  console.log("Trạng thái giỏ hàng hiện tại:", cartStore.isOpen);
};
</script>