<template>
  <div class="checkout-left-form">
    <!-- 1. EXPRESS CHECKOUT -->
    <div class="express-checkout-section">
      <p class="express-title">Express checkout</p>
      <div class="express-buttons">
        <button class="btn-express vnpay" @click="openPaymentGateway('vnpay')">
          <img src="@/assets\images\logo-vnpay-rut-gon-duong-ban-doc.png" alt="VNPay">
        </button>
        <button class="btn-express zalopay" @click="openPaymentGateway('zalopay')">
          <img src="@/assets\images\zalopay-logo-png_seeklogo-391409.png" alt="ZaloPay">
        </button>
        <button class="btn-express momo" @click="openPaymentGateway('momo')">
          <div class="momo-wrap">
            <img src="@/assets\images\momo-logo-png_seeklogo-425716.png" alt="MoMo">
            <span>MoMo</span>
          </div>
        </button>
      </div>
    </div>

    <div class="divider-wrap"><span>OR</span></div>

    <!-- 2. CONTACT -->
    <section class="form-section">
      <div class="section-top">
        <h2 class="section-title">Contact</h2>
        <a href="#" class="login-link">Sign in</a>
      </div>
      <div class="floating-input" :class="{ 'has-error': errors.email }">
        <input type="email" id="email" v-model="formData.email" placeholder=" " @input="errors.email = ''" />
        <label for="email">Email</label>
      </div>
      <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      <div class="check-row">
        <input type="checkbox" id="news" v-model="formData.acceptsEmailMarketing" />
        <label for="news">Email me with news and offers</label>
      </div>
    </section>

    <!-- 3. DELIVERY (Bổ sung đầy đủ các trường) -->
    <section class="form-section mt-8">
      <h2 class="section-title">Delivery</h2>
      <div class="grid-form">
        <div class="select-field">
          <label>Country/Region</label>
          <select v-model="formData.country"><option value="Vietnam">Vietnam</option></select>
          <span class="chevron">▼</span>
        </div>

        <div class="row-fields">
          <div class="floating-input flex-1">
            <input type="text" v-model="formData.firstName" placeholder=" " />
            <label>First name (optional)</label>
          </div>
          <div class="floating-input flex-1" :class="{ 'has-error': errors.lastName }">
            <input type="text" v-model="formData.lastName" placeholder=" " @input="errors.lastName = ''" />
            <label>Last name</label>
          </div>
        </div>
        <span v-if="errors.lastName" class="error-text">{{ errors.lastName }}</span>

        <div class="floating-input">
          <input type="text" v-model="formData.company" placeholder=" " />
          <label>Company (optional)</label>
        </div>

        <div class="floating-input" :class="{ 'has-error': errors.address }">
          <input type="text" v-model="formData.address" placeholder=" " @input="errors.address = ''" />
          <label>Address</label>
        </div>
        <span v-if="errors.address" class="error-text">{{ errors.address }}</span>

        <div class="floating-input">
          <input type="text" v-model="formData.apartment" placeholder=" " />
          <label>Apartment, suite, etc. (optional)</label>
        </div>

        <div class="row-fields">
          <div class="floating-input flex-1" :class="{ 'has-error': errors.city }">
            <input type="text" v-model="formData.city" placeholder=" " @input="errors.city = ''" />
            <label>City</label>
          </div>
          <div class="floating-input flex-1">
            <input type="text" v-model="formData.postalCode" placeholder=" " />
            <label>Postal code (optional)</label>
          </div>
        </div>
        <span v-if="errors.city" class="error-text">{{ errors.city }}</span>

        <div class="floating-input has-icon" :class="{ 'has-error': errors.phone }">
          <input type="tel" v-model="formData.phone" placeholder=" " @input="errors.phone = ''" />
          <label>Phone</label>
          <div class="q-icon">?</div>
        </div>
        <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
      </div>
    </section>

    <!-- 4. PAYMENT -->
<!-- 4. PAYMENT -->
      <section class="payment-section mt-8">
    <h2 class="section-title">Payment</h2>
    <p class="sub-text">All transactions are secure and encrypted.</p>
    
    <div class="payment-container mt-4">
      <!-- 1. CREDIT CARD (KHÔI PHỤC Y HỆT ẢNH 2) -->
      <div class="pay-option" :class="{ 'active': formData.paymentMethod === 'credit-card' }">
        <div class="pay-header" @click="formData.paymentMethod = 'credit-card'">
          <div class="header-left">
            <div class="radio-outer">
              <div class="radio-inner" v-if="formData.paymentMethod === 'credit-card'"></div>
            </div>
            <span class="font-medium text-[14px]">Credit card</span>
          </div>
          <div class="header-right">
            <span class="brand-badge">VISA</span>
            <span class="brand-badge master"></span>
            <span class="brand-badge amex">AMEX</span>
            <span class="extra-count">+5</span>
          </div>
        </div>
        
        <!-- Form nhập thẻ (Chỉ hiện khi chọn Credit card) -->
        <div class="pay-body" v-if="formData.paymentMethod === 'credit-card'">
          <div class="floating-input has-icon" :class="{ 'has-error': errors.cardNumber }">
            <input type="text" v-model="formData.cardNumber" @input="handleCardInput" placeholder=" " />
            <label>Card number</label>
            <!-- Icon Ổ khóa -->
            <svg class="input-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          </div>
          
          <div class="row-fields mt-3">
            <div class="floating-input flex-1" :class="{ 'has-error': errors.cardExpiry }">
              <input type="text" v-model="formData.cardExpiry" @input="handleExpiryInput" placeholder=" " />
              <label>Expiration date (MM / YY)</label>
            </div>
            <div class="floating-input flex-1 has-icon" :class="{ 'has-error': errors.cardCvc }">
              <input type="text" v-model="formData.cardCvc" maxlength="4" placeholder=" " />
              <label>Security code</label>
              <!-- Icon Dấu hỏi -->
              <div class="q-icon-circle">?</div>
            </div>
          </div>
          
          <div class="floating-input mt-3" :class="{ 'has-error': errors.cardName }">
            <input type="text" v-model="formData.cardName" placeholder=" " />
            <label>Name on card</label>
          </div>

          <div class="check-row mt-4">
            <input type="checkbox" v-model="formData.useShippingAsBilling" id="bill-check" />
            <label for="bill-check" class="text-[13px]">Use shipping address as billing address</label>
          </div>
        </div>
      </div>

      <!-- 2. MOMO (FIX ẢNH LỖI VÀ LAYOUT) -->
      <div class="pay-header border-t" :class="{ 'active': formData.paymentMethod === 'momo' }" @click="formData.paymentMethod = 'momo'">
        <div class="header-left">
          <div class="radio-outer">
            <div class="radio-inner" v-if="formData.paymentMethod === 'momo'"></div>
          </div>
          <span class="text-[14px]">MoMo <small class="text-gray-500 ml-1">• Pay in full or in installments</small></span>
        </div>
        <img src="@/assets\images\momo-logo-png_seeklogo-425716.png" class="pay-brand-img" alt="MoMo">
      </div>

      <!-- 3. VNPAY (FIX ẢNH LỖI VÀ LAYOUT) -->
      <div class="pay-header border-t" :class="{ 'active': formData.paymentMethod === 'vnpay' }" @click="formData.paymentMethod = 'vnpay'">
        <div class="header-left">
          <div class="radio-outer">
            <div class="radio-inner" v-if="formData.paymentMethod === 'vnpay'"></div>
          </div>
          <span class="text-[14px]">VNPAY</span>
        </div>
        <img src="@/assets\images\logo-vnpay-rut-gon-duong-ban-doc.png" class="pay-brand-img" alt="VNPAY">
      </div>
    </div>

    <!-- PHẦN BILLING ADDRESS (HIỆN KHI CHỌN MOMO/VNPAY) -->
    <div v-if="formData.paymentMethod !== 'credit-card'" class="mt-8">
      <h2 class="section-title text-[17px]">Billing address</h2>
      <div class="payment-container mt-3">
        <div class="pay-header" :class="{ 'active': formData.billingAddressSameAsShipping }" @click="formData.billingAddressSameAsShipping = true">
          <div class="header-left">
            <div class="radio-outer"><div class="radio-inner" v-if="formData.billingAddressSameAsShipping"></div></div>
            <span class="text-[14px]">Same as shipping address</span>
          </div>
        </div>
        <div class="pay-header border-t" :class="{ 'active': !formData.billingAddressSameAsShipping }" @click="formData.billingAddressSameAsShipping = false">
          <div class="header-left">
            <div class="radio-outer"><div class="radio-inner" v-if="!formData.billingAddressSameAsShipping"></div></div>
            <span class="text-[14px]">Use a different billing address</span>
          </div>
        </div>
      </div>
    </div>
  </section>

    <!-- 5. SAVE INFORMATION (Giống ảnh 100%) -->
    <section class="form-section mt-8">
      <h5 class="section-sub">Save my information for a faster checkout</h5>
      <div class="save-info-box">
        <div class="phone-svg-wrap">
          <svg class="svg-icon-large" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="6" y="2" width="12" height="20" rx="2" />
            <line x1="11" y1="18" x2="13" y2="18" />
          </svg>
        </div>
        <div class="phone-entry">
          <label class="entry-label">Mobile phone (optional)</label>
          <div class="input-with-prefix">
            <span class="prefix-text">+84</span>
            <input type="tel" v-model="formData.savePhone" class="clean-input" />
          </div>
        </div>
      </div>
      <p class="terms-text">
        By providing your phone number, you agree to create a Shop account subject to Shop's <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
      </p>
    </section>

    <button class="btn-primary-pay" @click="submitCheckout" :disabled="isLoading">
      {{ isLoading ? 'Processing...' : 'Pay now' }}
    </button>

    <!-- 6. FOOTER POLICY LINKS -->
    <div class="policy-footer">
      <div class="policy-divider"></div>
      <div class="policy-links">
        <a href="#">Refund policy</a>
        <a href="#">Shipping</a>
        <a href="#">Privacy policy</a>
        <a href="#">Terms of service</a>
        <a href="#">Cancellations</a>
        <a href="#">Contact</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { cartStore, cartTotal } from '@/store/cartStore';

const router = useRouter();
const isLoading = ref(false);
const errors = reactive({});

const formData = reactive({
  email: '',
  lastName: '',
  address: '',
  city: '',
  phone: '',
  company: '',
  apartment: '',
  postalCode: '',
  paymentMethod: 'credit-card',
  billingAddressSameAsShipping: true,
  cardNumber: '',
  cardExpiry: '',
  cardName: '',
  savePhone: ''
});

const handleCardInput = (e) => {
  let v = e.target.value.replace(/\D/g, '').substring(0, 16);
  formData.cardNumber = v.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
};

const handleExpiryInput = (e) => {
  let v = e.target.value.replace(/\D/g, '').substring(0, 4);
  if (v.length >= 3) formData.cardExpiry = v.substring(0, 2) + ' / ' + v.substring(2);
  else formData.cardExpiry = v;
};

const validateForm = () => {
  Object.keys(errors).forEach(key => delete errors[key]);
  let isValid = true;
  if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) { errors.email = "Enter a valid email"; isValid = false; }
  if (!formData.lastName) { errors.lastName = "Enter a last name"; isValid = false; }
  if (!formData.address) { errors.address = "Enter an address"; isValid = false; }
  if (!formData.city) { errors.city = "Enter a city"; isValid = false; }
  if (!formData.phone) { errors.phone = "Enter a phone number"; isValid = false; }
  return isValid;
};

const submitCheckout = () => {
  // TRƯỜNG HỢP 1: Thanh toán qua MoMo hoặc VNPAY
  if (formData.paymentMethod === 'momo' || formData.paymentMethod === 'vnpay') {
    isLoading.value = true;
    
    // Giả lập thời gian chờ xử lý kết nối
    setTimeout(() => {
      alert(`Hệ thống đang chuyển hướng bạn đến trang đăng nhập ${formData.paymentMethod.toUpperCase()}...`);
      
      // Gọi hàm mở cổng thanh toán (đã cấu hình link ở bước trước)
      openPaymentGateway(formData.paymentMethod);
      
      isLoading.value = false;
    }, 1000);
    
    return; // Kết thúc hàm, không chạy xuống phần validate delivery bên dưới
  }

  // TRƯỜNG HỢP 2: Thanh toán qua Thẻ tín dụng (Mới cần validate delivery và thông tin thẻ)
  if (!validateForm()) {
    alert("Vui lòng hoàn thành thông tin thẻ và địa chỉ!");
    return;
  }

  // Logic xử lý thẻ tín dụng cũ của em...
  isLoading.value = true;
  setTimeout(() => {
    alert("Thanh toán qua thẻ thành công!");
    cartStore.clearCart();
    router.push('/success');
    isLoading.value = false;
  }, 1500);
};

const openPaymentGateway = (type) => {
  formData.paymentMethod = type;
  
  let url = '';
  if (type === 'vnpay') {
    // Đây là link test có sẵn tham số của VNPAY để demo giao diện
    url = 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html?vnp_Amount=2000000&vnp_Command=pay&vnp_CreateDate=20240424000000&vnp_CurrCode=VND&vnp_IpAddr=127.0.0.1&vnp_Locale=vn&vnp_OrderInfo=Thanh+toan+don+hang+LATRA&vnp_OrderType=other&vnp_ReturnUrl=http%3A%2F%2Flocalhost%3A5173%2Fsuccess&vnp_TmnCode=DEMO0001&vnp_TxnRef=123456&vnp_Version=2.1.0&vnp_SecureHash=3e1e8654877d9f4370830495f573216834b66f7f6f5956a939023419914488b3';
  } else {
    url = 'https://momo.vn/pay';
  }

  window.open(url, 'Payment', 'width=500,height=750,top=100,left=500');
};
</script>

<style scoped>
.payment-container {
  border: 1px solid #d9d9d9;
  border-radius: 5px;
  background: #fff;
  overflow: hidden;
}

.pay-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.pay-option.active .pay-header, .pay-header.active {
  background-color: #fbfbfb;
}

.pay-option.active {
  border-bottom: 1px solid #d9d9d9;
}

.pay-body {
  padding: 16px;
  background: #fafafa;
  border-top: 1px solid #d9d9d9;
}

/* Radio Button */
.radio-outer {
  width: 18px;
  height: 18px;
  border: 1px solid #d9d9d9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  background: #fff;
}
.radio-inner {
  width: 10px;
  height: 10px;
  background: #000;
  border-radius: 50%;
}

/* Logos & Badges */
.header-right { display: flex; align-items: center; gap: 4px; }
.brand-badge {
  border: 1px solid #e1e1e1;
  border-radius: 3px;
  font-size: 9px;
  font-weight: bold;
  padding: 2px 4px;
  background: #fff;
}
.master { width: 22px; height: 14px; background: linear-gradient(90deg, #eb001b 50%, #f79e1b 50%); border: none; }
.extra-count { font-size: 11px; color: #737373; margin-left: 2px; }
.pay-brand-img { height: 20px; max-width: 60px; object-fit: contain; }

/* Icons in Input */
.has-icon { position: relative; }
.input-icon-svg {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #737373;
}
.q-icon-circle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  border: 1px solid #737373;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: #737373;
}
.checkout-left-form {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  max-width: 580px;
  color: #333;
}

/* Ép icon nhỏ lại */
.svg-icon { width: 18px !important; height: 18px !important; color: #737373; }
.svg-icon-large { width: 22px !important; height: 22px !important; color: #333; }

/* Nút ví điện tử */
.express-title { text-align: center; font-size: 13px; color: #737373; margin-bottom: 12px; }
.express-buttons { display: flex; gap: 10px; }
.btn-express { flex: 1; height: 46px; border: 1px solid #d9d9d9; border-radius: 5px; background: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.btn-express img { height: 22px; max-width: 80%; object-fit: contain; }
.momo { background: #a50064; border: none; color: #fff; }
.momo-wrap { display: flex; align-items: center; gap: 8px; font-weight: bold; font-size: 17px; }

/* Divider */
.divider-wrap { display: flex; align-items: center; margin: 30px 0; color: #737373; font-size: 13px; }
.divider-wrap::before, .divider-wrap::after { content: ''; flex: 1; border-bottom: 1px solid #e5e5e5; }
.divider-wrap span { padding: 0 15px; }

/* Floating Inputs */
.floating-input { position: relative; width: 100%; margin-top: 12px; }
.floating-input input { 
  width: 100%; padding: 22px 12px 6px; border: 1px solid #d9d9d9; border-radius: 5px; 
  font-size: 14px; outline: none; background: #fff; transition: 0.2s;
}
.floating-input label { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #737373; pointer-events: none; transition: 0.2s; font-size: 14px; }
.floating-input input:focus + label, .floating-input input:not(:placeholder-shown) + label { top: 10px; font-size: 11px; }
.floating-input input:focus { border-color: #197bbd; box-shadow: 0 0 0 1px #197bbd; }

/* Error State */
.has-error input { border-color: #ff4d4f !important; background-color: #fff2f0 !important; }
.error-text { color: #ff4d4f; font-size: 12px; margin-top: 4px; display: block; }

/* Sections */
.section-title { font-size: 19px; font-weight: 600; margin-bottom: 15px; }
.login-link { color: #197bbd; font-size: 14px; text-decoration: underline; }

/* Grid */
.row-fields { display: flex; gap: 12px; }
.flex-1 { flex: 1; }

/* Select Field */
.select-field { position: relative; border: 1px solid #d9d9d9; border-radius: 5px; background: #fff; margin-top: 12px; }
.select-field label { position: absolute; top: 6px; left: 12px; font-size: 12px; color: #737373; }
.select-field select { width: 100%; padding: 22px 12px 6px; border: none; appearance: none; outline: none; background: transparent; }
.chevron { position: absolute; right: 12px; top: 20px; font-size: 10px; color: #737373; }

/* Payment Box */
.payment-container { border: 1px solid #d9d9d9; border-radius: 5px; overflow: hidden; margin-top: 15px; background: #fff; }
.pay-header { display: flex; justify-content: space-between; align-items: center; padding: 16px; cursor: pointer; }
.pay-option.active { background: #fafafa; }
.pay-body { padding: 16px; background: #fafafa; border-top: 1px solid #d9d9d9; }
.radio-outer { width: 18px; height: 18px; border: 1px solid #d9d9d9; border-radius: 50%; background: #fff; position: relative; margin-right: 10px; }
.radio-inner { width: 10px; height: 10px; background: #000; border-radius: 50%; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
.brand-badge { border: 1px solid #e1e1e1; border-radius: 3px; font-size: 8px; font-weight: bold; padding: 2px 4px; background: #fff; margin-left: 4px; }
.master { width: 22px; height: 14px; background: linear-gradient(90deg, #eb001b 50%, #f79e1b 50%); border: none; }
.pay-brand-img { height: 20px; object-fit: contain; }

/* Save Info Box (Fix giống ảnh) */
.save-info-box { display: flex; align-items: center; border: 1px solid #d9d9d9; border-radius: 5px; padding: 12px 16px; background: #fff; margin-top: 15px; }
.phone-entry { flex: 1; margin-left: 15px; }
.entry-label { font-size: 11px; color: #737373; }
.input-with-prefix { display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.prefix-text { font-weight: 600; font-size: 15px; color: #333; }
.clean-input { border: none; outline: none; width: 100%; font-size: 15px; padding: 0; background: transparent; }
.terms-text { font-size: 12px; color: #737373; margin-top: 10px; }
.terms-text a { text-decoration: underline; color: #737373; }

/* Button */
.btn-primary-pay { width: 100%; padding: 20px; background: #000; color: #fff; border: none; border-radius: 5px; font-size: 18px; font-weight: bold; cursor: pointer; margin-top: 40px; }

/* Footer Policies */
.policy-footer { margin-top: 40px; margin-bottom: 50px; }
.policy-divider { border-top: 1px solid #e5e5e5; margin-bottom: 15px; }
.policy-links { display: flex; flex-wrap: wrap; gap: 15px; }
.policy-links a { font-size: 13px; color: #333; text-decoration: underline; }

/* Utilities */
.mt-8 { margin-top: 30px; }
.check-row { display: flex; align-items: center; gap: 10px; margin-top: 12px; font-size: 14px; }
.check-row input { width: 18px; height: 18px; accent-color: #000; }
.q-icon { width: 18px; height: 18px; border: 1px solid #737373; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; color: #737373; cursor: help; }
.has-icon input { padding-right: 40px; }
.has-icon .q-icon, .has-icon .svg-icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); }

.pay-option.active, .pay-header.active {
  border: 1px solid #000; /* Viền đen đậm */
  background-color: #fbfbfb; /* Nền xám cực nhạt */
  position: relative;
  z-index: 2; /* Đè lên viền xám xung quanh */
  border-radius: 4px; /* Nếu muốn bo góc nhẹ cho hàng active */
}

/* Fix lỗi viền chồng nhau */
.payment-container .pay-header.active {
  margin: -1px; /* Đẩy viền đè lên khung cha */
}

/* Radio chuẩn Apple/Shopify */
.radio-outer {
  width: 18px;
  height: 18px;
  border: 1px solid #d9d9d9;
  border-radius: 50%;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.radio-inner {
  width: 10px;
  height: 10px;
  background: #000;
  border-radius: 50%;
}

.pay-brand-img {
  height: 20px;
  object-fit: contain;
}

.section-title {
  font-size: 19px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
}</style>