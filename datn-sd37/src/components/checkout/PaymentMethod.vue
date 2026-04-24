<template>
  <div class="mt-2">
    <h2 class="text-[17px] font-medium mb-1">Payment</h2>
    <p class="text-[14px] text-[#737373] mb-4">All transactions are secure and encrypted.</p>
    
    <div class="border border-[#d9d9d9] rounded-[5px] overflow-hidden bg-[#fafafa]">
      <!-- Header Thẻ -->
      <div class="p-4 border-b border-[#d9d9d9] flex justify-between items-center bg-[#f4f4f4]">
        <label class="flex items-center gap-2 font-medium text-[14px] cursor-pointer">
          <input type="radio" name="payment" checked class="accent-black w-[18px] h-[18px]"> Credit card
        </label>
        <div class="flex gap-1 text-[10px] font-bold text-gray-600">VISA / MC</div>
      </div>
      
      <!-- Input Thẻ -->
      <div class="p-4 bg-[#fafafa] flex flex-col gap-3">
        <input type="text" placeholder="Card number" class="shopify-input !mb-0">
        <div class="grid grid-cols-2 gap-3">
          <input type="text" placeholder="Expiration date (MM / YY)" class="shopify-input !mb-0">
          <input type="text" placeholder="Security code" class="shopify-input !mb-0">
        </div>
        <input type="text" placeholder="Name on card" class="shopify-input !mb-0">
      </div>
    </div>
  </div>
</template>

<style scoped>
.shopify-input {
  width: 100%; padding: 13px 11px; border: 1px solid #d9d9d9; border-radius: 5px; font-size: 14px; color: #333; outline: none; transition: all 0.2s ease;
}
.shopify-input:focus { border-color: #000; box-shadow: 0 0 0 1px #000; }
</style>