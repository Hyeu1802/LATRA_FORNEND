<template>
  <header class="custom-navbar sticky-top">
    <div class="container-fluid px-lg-5 d-flex align-items-center justify-content-between py-3 border-bottom bg-white">
      
      <!-- LOGO -->
      
        <h2 class="fw-bold mb-0 logo-text">LATRA</h2>
      

      <!-- MENU ĐIỀU HƯỚNG CHÍNH -->
      <nav class="main-nav d-none d-lg-block">
        <ul class="nav-list mb-0">
          <!-- Cases -->
          <li class="nav-item-wrapper" @mouseenter="activeMenu = 'products'" @mouseleave="activeMenu = null">
            <a class="nav-link-main" href="#">Cases <i class="bi bi-chevron-down arrow"></i></a>
            <!-- MEGA MENU CASES -->
            <div class="mega-menu-box" :class="{ 'is-active': activeMenu === 'products' }">
              <div class="container py-5">
                <div class="mega-content-grid">
                  <!-- Cột Apple -->
                  <div class="mega-col">
                    <h6 class="menu-title">Apple iPhone</h6>
                    <ul class="mega-list">
                      <li v-for="phone in applePhones" :key="phone">
                        <a href="#" @click.prevent="selectPhone(phone)">{{ phone }}</a>
                      </li>
                    </ul>
                  </div>
                  <!-- Cột Samsung -->
                  <div class="mega-col">
                    <h6 class="menu-title">Samsung Galaxy</h6>
                    <ul class="mega-list">
                      <li v-for="phone in samsungPhones" :key="phone.name">
                        <a href="#" @click.prevent="selectPhone(phone.name)">
                          {{ phone.name }}
                          <span v-if="phone.isNew" class="badge-new">NEW</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <!-- Cột Google -->
                  <div class="mega-col">
                    <h6 class="menu-title">Google Pixel</h6>
                    <ul class="mega-list">
                      <li v-for="phone in googlePhones" :key="phone">
                        <a href="#" @click.prevent="selectPhone(phone)">{{ phone }}</a>
                      </li>
                    </ul>
                  </div>
                  <!-- Phần Product Cards bên phải -->
                  <div class="mega-products-display">
                    <div class="mega-card-item" v-for="item in megaProducts" :key="item.name" @click="selectPhone(item.name)">
                      <div class="card-img-wrap"><img :src="item.img" :alt="item.name"></div>
                      <div class="card-info">
                        <h6 v-html="item.formattedName"></h6>
                        <div class="card-arrow"><i class="bi bi-arrow-up-right"></i></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li class="nav-item-wrapper"><a class="nav-link-main" href="#">Screen Protection</a></li>
          <li class="nav-item-wrapper"><a class="nav-link-main" href="#">Charging</a></li>
          <li class="nav-item-wrapper"><a class="nav-link-main" href="#">Accessories</a></li>
          <li class="nav-item-wrapper"><a class="nav-link-main" href="#">About</a></li>
        </ul>
      </nav>

      <!-- ICONS BÊN PHẢI -->
      <div class="header-icons d-flex align-items-center gap-3">
        <!-- Tìm kiếm -->
        <div class="search-box-wrap d-none d-md-block">
          <input type="text" v-model="searchKeyword" @keyup.enter="handleSearch" placeholder="Tìm kiếm...">
          <i class="bi bi-search" @click="handleSearch"></i>
        </div>

        <a href="#" class="icon-btn"><i class="bi bi-person"></i></a>
        
        <!-- GIỎ HÀNG -->
        <a href="#" class="icon-btn position-relative" @click.prevent="cartStore.toggleCart()">
          <i class="bi bi-cart3"></i>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { cartStore, cartCount } from '@/store/cartStore'; 

const router = useRouter(); 
const activeMenu = ref<string | null>(null);
const searchKeyword = ref('');

const applePhones = ['iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17', 'iPhone 17 Air', 'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 15 Pro Max', 'iPhone 15 Pro'];
const samsungPhones = [
  { name: 'Galaxy S26 Ultra', isNew: true }, { name: 'Galaxy S26 Plus', isNew: true }, { name: 'Galaxy S26', isNew: true },
  { name: 'Galaxy S25 Ultra' }, { name: 'Galaxy S25+' }
];
const googlePhones = ['Pixel 10 Pro XL', 'Pixel 10 Pro', 'Pixel 9 Pro XL', 'Pixel 9 Pro'];
const megaProducts = [
  { name: 'Super Thin Case', formattedName: 'Super Thin Case', img: 'https://placehold.co/300x400/a8b9d3/ffffff?text=Super+Thin' },
  { name: 'Magnetic Case', formattedName: 'Magnetic Case', img: 'https://placehold.co/300x400/4c6b8c/ffffff?text=Magnetic' },
  { name: 'Active Case', formattedName: 'Active Case', img: 'https://placehold.co/300x400/e6e6e6/333333?text=Active' }
];

const handleSearch = () => {
  if (searchKeyword.value.trim()) {
    router.push({ path: '/shop-all', query: { q: searchKeyword.value } });
    searchKeyword.value = '';
  }
};

const selectPhone = (name: string) => {
  activeMenu.value = null; 
  const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
  router.push({ name: 'Category', params: { slug } });
};

const goHome = () => { activeMenu.value = null; router.push('/'); };
</script>

<style scoped>
/* CSS CHUẨN PHONG CÁCH PEEL */
.custom-navbar { background: #fff; z-index: 1050; width: 100%; }
.logo-text { letter-spacing: 0.2em; font-size: 22px; color: #000; text-decoration: none; }

/* NAV LIST */
.nav-list { list-style: none; display: flex; gap: 30px; padding: 0; }
.nav-link-main { 
  text-decoration: none; color: #000; font-weight: 500; font-size: 14px; 
  padding: 20px 0; display: flex; align-items: center; gap: 5px;
}
.nav-link-main:hover { color: #555; }
.arrow { font-size: 10px; transition: 0.3s; }

/* MEGA MENU BOX */
.mega-menu-box {
  position: absolute; top: 100%; left: 0; width: 100vw; background: #fff;
  border-top: 1px solid #f0f0f0; box-shadow: 0 15px 30px rgba(0,0,0,0.05);
  visibility: hidden; opacity: 0; transform: translateY(10px);
  transition: all 0.3s ease; z-index: 999;
}
.mega-menu-box.is-active { visibility: visible; opacity: 1; transform: translateY(0); }

/* GRID LAYOUT CHO MEGA MENU */
.mega-content-grid {
  display: grid;
  grid-template-columns: 180px 180px 180px 1fr;
  gap: 40px;
}

.menu-title { font-weight: 700; font-size: 14px; margin-bottom: 20px; color: #000; }
.mega-list { list-style: none; padding: 0; }
.mega-list li { margin-bottom: 10px; }
.mega-list a { text-decoration: none; color: #555; font-size: 13.5px; transition: 0.2s; }
.mega-list a:hover { color: #000; text-decoration: underline; }

/* BADGE NEW XỊN NHƯ ẢNH */
.badge-new {
  background: #2b6cb0; color: #fff; font-size: 8px; font-weight: bold;
  padding: 2px 6px; border-radius: 10px; margin-left: 5px; vertical-align: middle;
}

/* PHẦN SẢN PHẨM BÊN PHẢI MEGA MENU */
.mega-products-display { display: flex; gap: 15px; }
.mega-card-item { flex: 1; cursor: pointer; border-radius: 12px; overflow: hidden; border: 1px solid #f0f0f0; transition: 0.3s; }
.mega-card-item:hover { transform: translateY(-5px); border-color: #ccc; }
.card-img-wrap { width: 100%; aspect-ratio: 3/4; background: #f8f8f8; }
.card-img-wrap img { width: 100%; height: 100%; object-fit: cover; }
.card-info { padding: 12px; display: flex; justify-content: space-between; align-items: center; }
.card-info h6 { font-size: 13px; font-weight: 600; margin: 0; line-height: 1.2; }
.card-arrow { width: 28px; height: 28px; border-radius: 50%; background: #eee; display: flex; align-items: center; justify-content: center; font-size: 12px; }

/* ICONS & SEARCH */
.search-box-wrap { position: relative; }
.search-box-wrap input {
  border: none; background: #f4f4f4; padding: 8px 35px 8px 15px; border-radius: 20px; font-size: 13px; width: 200px; outline: none;
}
.search-box-wrap i { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: #888; cursor: pointer; }
.icon-btn { font-size: 20px; color: #000; text-decoration: none; }

/* BADGE GIỎ HÀNG CHUẨN ẢNH PEEL */
.cart-badge {
  position: absolute; top: -5px; right: -8px; background: #e32c2b; color: #fff;
  font-size: 10px; font-weight: bold; width: 18px; height: 18px;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  border: 2px solid #fff;
}
</style>