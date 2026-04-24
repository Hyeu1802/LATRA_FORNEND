<script setup lang="ts">
import CheckoutForm from '@/components/checkout/CheckoutForm.vue';
import OrderSummary from '@/components/checkout/OrderSummary.vue';
</script>

<template>
  <!-- Set font chữ chuẩn của Apple/Shopify -->
  <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;" 
       class="min-h-screen flex flex-col-reverse lg:flex-row text-[#333333]">
    
    <!-- CỘT TRÁI (Form nhập) - Chiếm 55%, nền trắng -->
    <div class="w-full lg:w-[55%] bg-white flex justify-end">
      <div class="w-full max-w-[650px] px-6 lg:px-12 py-10 lg:py-14">
        <CheckoutForm />
      </div>
    </div>
    
    <!-- CỘT PHẢI (Đơn hàng) - Chiếm 45%, nền xám nhạt -->
    <div class="w-full lg:w-[45%] bg-[#fafafa] lg:border-l border-[#e6e6e6]">
      <div class="w-full max-w-[500px] px-6 lg:px-12 py-10 lg:py-14">
        <OrderSummary />
      </div>
    </div>

  </div>
</template>