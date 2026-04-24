<template>
  <div class="cart-page container">
    <h1 class="cart-title">Your cart</h1>

    <div v-if="cartStore.items.length === 0" class="empty-cart-msg">
      <p>Your cart is currently empty.</p>
      <button @click="$router.push('/')" class="btn-shop-now">SHOP NOW</button>
    </div>

    <div v-else class="cart-content">
      <!-- Bảng tiêu đề -->
      <div class="cart-table-header d-none d-md-grid">
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span>Total</span>
      </div>

      <!-- Danh sách sản phẩm -->
      <div class="cart-items">
        <div v-for="item in cartStore.items" :key="item.variantId" class="cart-item-row">
          <!-- Cột Sản phẩm -->
          <div class="product-col">
            <div class="product-img">
              <img :src="item.image" :alt="item.name" />
            </div>
            <div class="product-info">
              <h3 class="item-name">{{ item.name }}</h3>
              <p class="item-variant">Color: {{ item.color }}</p>
              <!-- Hiển thị tag quà tặng nếu giá = 0 hoặc có logic riêng -->
              <span v-if="item.price === 0" class="free-gift-tag">
                <i class="bi bi-tag-fill"></i> Free gift
              </span>
              <button @click="cartStore.removeItem(item.variantId)" class="remove-btn">Remove</button>
            </div>
          </div>

          <!-- Cột Giá -->
          <div class="price-col">
            <span :class="{ 'line-through': item.price === 0 }">
              ${{ item.price > 0 ? item.price.toFixed(2) : '24.00' }}
            </span>
            <span v-if="item.price === 0" class="text-danger d-block">$0.00</span>
          </div>

          <!-- Cột Số lượng -->
          <div class="quantity-col">
            <div class="qty-selector">
              <button @click="cartStore.updateQuantity(item.variantId, -1)">-</button>
              <input type="number" :value="item.quantity" readonly />
              <button @click="cartStore.updateQuantity(item.variantId, 1)">+</button>
            </div>
          </div>

          <!-- Cột Tổng tiền dòng -->
          <div class="total-col">
            <span class="fw-bold">${{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- Phần Tổng kết (Summary) -->
     <!-- Phần Tổng kết (Summary) -->
<div class="cart-summary-section">
  <div class="summary-box">
    <div class="d-flex justify-content-between align-items-center mb-2">
      <span class="estimated-text">Estimated total</span>
      <span class="total-price-text">${{ cartTotal.toFixed(2) }} USD</span>
    </div>
    <p class="tax-note">Taxes and <a href="#">Shipping</a> calculated at checkout</p>
    
    <!-- Nút Check Out chính dẫn sang form nhập địa chỉ -->
    <button class="btn-checkout-main" @click="$router.push('/checkout')">
      Check Out
    </button>

    <!-- Nút thanh toán nhanh qua Ví điện tử -->
    <div class="express-checkout-buttons mt-3">
      <!-- MoMo -->
        <button class="btn-express btn-momo" @click="handleFastPayment('momo')">
        <img src="@/assets\images\momo-logo-png_seeklogo-425716.png" alt="MoMo" />
        </button>

    <!-- ZaloPay -->
        <button class="btn-express btn-zalopay" @click="handleFastPayment('zalopay')">
        <img src="@/assets\images\zalopay-logo-png_seeklogo-391409.png" alt="ZaloPay" />
        </button>

        <!-- VNPay -->
        <button class="btn-express btn-vnpay" @click="handleFastPayment('vnpay')">
        <img src="@/assets\images\logo-vnpay-rut-gon-duong-ban-doc.png" alt="VNPay" />
        </button>
    </div>
  </div>
</div>
    </div>
  </div>
</template>

<script setup>
import { cartStore, cartTotal } from '@/store/cartStore';
import { useRouter } from 'vue-router';
const router = useRouter();

const handleFastPayment = (provider) => {
  console.log(`Đang khởi tạo thanh toán nhanh qua: ${provider}`);
  
  // Giả lập logic:
  if (cartStore.items.length === 0) {
    alert("Giỏ hàng của bạn đang trống!");
    return;
  }

  // Thông thường ở đây sẽ gọi API Backend của Đan (M1) để lấy link thanh toán
  // Ví dụ demo:
  switch(provider) {
    case 'momo':
      alert("Đang chuyển hướng sang ứng dụng MoMo...");
      // window.location.href = "link_thanh_toan_momo_tu_backend";
      break;
    case 'zalopay':
      alert("Đang mở cổng thanh toán ZaloPay...");
      break;
    case 'vnpay':
      alert("Đang kết nối với ngân hàng qua VNPay...");
      break;
  }
};
</script>

<style scoped>

.btn-express img {
  height: 24px;      /* Cố định độ cao */
  width: auto;       /* Tự động chiều rộng theo tỉ lệ */
  max-width: 100%;   /* Không tràn nút */
  display: block; 
  object-fit: contain;    /* Tránh khoảng cách lạ */
}

.express-checkout-buttons {
  display: flex;
  gap: 10px;
}

.btn-express {
  flex: 1;
  height: 48px;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #fff;
}

.btn-express img {
  height: 28px; /* Chỉnh logo vừa vặn */
  object-fit: contain;
}

/* Màu nền khi hover hoặc màu đặc trưng nếu muốn giống ảnh */
.btn-momo:hover { background-color: #fce4ec; border-color: #A50064; }
.btn-zalopay:hover { background-color: #e3f2fd; border-color: #008FE5; }
.btn-vnpay:hover { background-color: #fff9f9; border-color: #ed1c24; }

/* Nút Check Out chính */
.btn-checkout-main {
  width: 100%;
  background: #000;
  color: #fff;
  border: none;
  padding: 18px;
  border-radius: 12px; /* Bo góc tròn hơn cho hiện đại */
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 10px;
}

.btn-checkout-main:hover {
  background: #333;
}
.cart-page {
  padding-top: 80px;
  padding-bottom: 100px;
  max-width: 1100px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.cart-title {
  text-align: center;
  font-size: 48px;
  font-weight: 500;
  margin-bottom: 60px;
}

/* Bảng hiển thị kiểu Grid */
.cart-table-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  padding-bottom: 10px;
  border-bottom: 1px solid #e5e5e5;
  color: #737373;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cart-item-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  align-items: center;
  padding: 30px 0;
  border-bottom: 1px solid #e5e5e5;
}

/* Cột Sản phẩm */
.product-col { display: flex; gap: 20px; }
.product-img {
  width: 120px;
  height: 120px;
  background: #f7f7f7;
  border-radius: 8px;
  padding: 10px;
}
.product-img img { width: 100%; height: 100%; object-fit: contain; }

.item-name { font-size: 16px; font-weight: 500; margin-bottom: 5px; }
.item-variant { color: #737373; font-size: 14px; margin-bottom: 8px; }
.free-gift-tag {
  background: #fff0f0;
  color: #d72c0d;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 20px;
  display: inline-block;
  margin-bottom: 10px;
}
.remove-btn {
  background: none;
  border: none;
  text-decoration: underline;
  font-size: 13px;
  color: #333;
  cursor: pointer;
  padding: 0;
}

/* Bộ chọn số lượng */
.qty-selector {
  display: flex;
  align-items: center;
  border: 1px solid #e5e5e5;
  border-radius: 30px;
  width: fit-content;
  padding: 5px 15px;
}
.qty-selector button {
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
.qty-selector input {
  width: 40px;
  text-align: center;
  border: none;
  outline: none;
  font-weight: 500;
}

/* Summary Section */
.cart-summary-section {
  display: flex;
  justify-content: flex-end;
  margin-top: 40px;
}
.summary-box {
  width: 100%;
  max-width: 400px;
  text-align: right;
}
.estimated-text { font-size: 20px; font-weight: 500; }
.total-price-text { font-size: 20px; font-weight: 600; }
.tax-note { font-size: 13px; color: #737373; margin: 10px 0 25px; }
.tax-note a { color: #737373; text-decoration: underline; }

.btn-checkout-main {
  width: 100%;
  background: #000;
  color: #fff;
  border: none;
  padding: 18px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
}

/* Express Buttons */
.express-checkout-buttons {
  display: flex;
  gap: 10px;
}
.btn-express {
  flex: 1;
  height: 45px;
  border-radius: 5px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.btn-shop-pay { background: #5a31f4; color: white; font-weight: bold; font-style: italic; }
.btn-paypal { background: #ffc439; color: #003087; font-weight: bold; }
.btn-gpay { background: #000; }
.btn-gpay img { height: 25px; }

.line-through { text-decoration: line-through; color: #999; }
</style>