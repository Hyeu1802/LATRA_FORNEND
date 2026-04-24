<template>
  <div class="bg-[#f5f5f5] p-4 rounded-lg w-full max-w-[450px] mx-auto lg:mx-0">
    <!-- Container chứa danh sách sản phẩm lấy từ Store -->
    <div class="relative group">
      <div 
        ref="scrollContainer"
        @scroll="handleScroll"
        class="max-h-[420px] overflow-y-auto pr-2 custom-scrollbar bg-white p-3 rounded-md border border-[#e5e5e5]"
      >
        <!-- Lặp qua các sản phẩm THẬT trong giỏ hàng -->
        <div v-for="item in cartStore.items" :key="item.variantId" class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-4">
            <div class="relative">
              <div class="w-[64px] h-[64px] bg-[#f2f2f2] border border-[#d9d9d9] rounded-[8px] flex items-center justify-center overflow-hidden">
                <img :src="item.image" :alt="item.name" class="w-10 h-10 object-contain">
              </div>
              <!-- Số lượng thật -->
              <span class="absolute -top-2 -right-2 bg-black text-white text-[11px] font-bold w-[20px] h-[20px] flex justify-center items-center rounded-full">
                {{ item.quantity }}
              </span>
            </div>
            <div class="flex flex-col">
              <span class="font-medium text-[14px] text-[#333]">{{ item.name }}</span>
              <span class="text-[12px] text-[#737373]">{{ item.color }} / {{ item.ram }}</span>
              <button class="text-[12px] text-[#737373] underline text-left mt-1" @click="goBackToCart">Modify</button>
            </div>
          </div>
          <div class="text-right">
            <!-- Tính giá tiền thật -->
            <span class="font-medium text-[14px] text-[#333]">${{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
        </div>

        <!-- Nếu giỏ hàng trống -->
        <div v-if="cartStore.items.length === 0" class="py-10 text-center text-gray-400">
          Your cart is empty
        </div>
      </div>

      <!-- Nút Scroll (Chỉ hiện khi có nhiều hàng và chưa cuộn xuống đáy) -->
      <div 
        v-if="!isAtBottom && cartStore.items.length > 4"
        class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#6b6b6b] text-white px-4 py-2 rounded-full text-[13px] flex items-center gap-2 shadow-lg pointer-events-none transition-opacity duration-300"
      >
        Scroll for more items
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
      </div>
    </div>

    <!-- Ô nhập mã giảm giá -->
    <div class="flex gap-3 py-5 border-y border-[#dfdfdf] my-5">
      <input type="text" placeholder="Discount code or gift card" class="w-full p-3 border border-[#d9d9d9] rounded-[5px] outline-none text-[14px] bg-white focus:border-black focus:shadow-[0_0_0_1px_black] transition">
      <button class="bg-[#f0f0f0] text-[#8c8c8c] px-5 rounded-[5px] font-medium text-[14px] whitespace-nowrap border border-[#d9d9d9]">Apply</button>
    </div>

    <!-- Tính tiền -->
    <div class="space-y-3 px-1">
      <div class="flex justify-between text-[14px] text-[#535353]">
        <span>Subtotal • {{ cartCount }} items</span>
        <span class="font-medium text-[#333]">${{ cartTotal.toFixed(2) }}</span>
      </div>
      <div class="flex justify-between text-[14px] text-[#535353]">
        <span class="flex items-center gap-1">Shipping <span class="text-[#737373] border rounded-full w-4 h-4 flex items-center justify-center text-[10px]">?</span></span>
        <span class="text-[13px] text-[#737373]">Enter shipping address</span>
      </div>
      <div class="flex justify-between items-center pt-4 border-t border-[#dfdfdf]">
        <span class="text-[18px] text-[#333] font-bold">Total</span>
        <div class="flex items-baseline gap-2">
          <span class="text-[12px] text-[#737373]">USD</span>
          <span class="text-[24px] font-bold text-[#333]">${{ cartTotal.toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { cartStore, cartTotal, cartCount } from '@/store/cartStore';

const isAtBottom = ref(false);
const scrollContainer = ref(null);

const handleScroll = (e) => {
  const { scrollTop, scrollHeight, clientHeight } = e.target;
  if (scrollTop + clientHeight >= scrollHeight - 20) {
    isAtBottom.value = true;
  } else {
    isAtBottom.value = false;
  }
};

const goBackToCart = () => {
  cartStore.isOpen = true; // Mở lại giỏ hàng để khách sửa
};

// Check ngay khi load xem có cần hiện nút scroll không
onMounted(() => {
  if (scrollContainer.value) {
    const { scrollHeight, clientHeight } = scrollContainer.value;
    if (scrollHeight <= clientHeight) isAtBottom.value = true;
  }
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 8px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #d1d1d1; border-radius: 10px; border: 2px solid #f5f5f5; }
</style>