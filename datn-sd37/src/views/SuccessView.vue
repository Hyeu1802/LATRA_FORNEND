<template>
  <div class="success-container min-h-screen flex flex-col items-center justify-center p-6 bg-white text-[#333]">
    <!-- Icon Checkmark xanh kiểu Apple -->
    <div class="mb-6 w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
      <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
    </div>

    <h1 class="text-3xl font-bold mb-2">Thank you, {{ customerName }}!</h1>
    <p class="text-gray-500 mb-8 text-center max-w-md">
      Your order <span class="font-bold text-black">#{{ orderId }}</span> has been confirmed. 
      We'll send an update once your items are on their way.
    </p>

    <!-- Box thông tin đơn hàng -->
    <div class="w-full max-w-2xl border rounded-lg p-6 bg-[#fafafa]">
      <h2 class="font-bold mb-4 border-b pb-4">Order Details</h2>
      <div class="space-y-4">
        <div v-for="item in orderItems" :key="item.variantId" class="flex justify-between items-center text-sm">
          <span>{{ item.quantity }}x {{ item.name }} ({{ item.color }})</span>
          <span class="font-medium">${{ (item.price * item.quantity).toFixed(2) }}</span>
        </div>
      </div>
      
      <div class="border-t mt-6 pt-4 space-y-2 text-sm">
        <div class="flex justify-between">
          <span class="text-gray-500">Shipping to:</span>
          <span class="font-medium text-right">{{ address }}</span>
        </div>
        <div class="flex justify-between text-lg font-bold pt-4">
          <span>Total Paid</span>
          <span>${{ totalAmount.toFixed(2) }} USD</span>
        </div>
      </div>
    </div>

    <button @click="goHome" class="mt-10 bg-black text-white px-10 py-4 rounded-lg font-bold hover:opacity-80 transition">
      CONTINUE SHOPPING
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Dữ liệu giả lập (Sau này Đan BE sẽ trả về hoặc lấy từ Store trước khi xóa)
const customerName = ref('Đức');
const orderId = ref('LATRA-' + Math.floor(Math.random() * 100000));
const totalAmount = ref(104.50);
const address = ref('123 Đường ABC, Quận 1, TP.HCM');
const orderItems = ref([
  { variantId: 1, name: 'Thin Wall Charger', color: 'Black', quantity: 1, price: 24.00 },
  { variantId: 2, name: 'iPhone 17 Pro Case', color: 'Titan', quantity: 1, price: 44.00 },
]);

const goHome = () => {
  router.push('/');
};

// Logic: Khi trang này load lên, có thể gọi API check trạng thái thanh toán từ Đan (M1)
onMounted(() => {
  window.scrollTo(0, 0);
});
</script>

<style scoped>
.success-container {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
</style>