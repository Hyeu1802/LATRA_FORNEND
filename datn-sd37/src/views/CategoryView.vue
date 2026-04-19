<template>
  <div class="category-page py-5" style="font-family: 'Inter', sans-serif;">
    <div class="container-fluid px-4 px-xl-5">
      <div class="row">

        <div class="col-lg-3">
          <FilterSidebar :types="dynamicTypes" :models="dynamicPhoneModels" v-model:selectedTypes="selectedTypes"
            v-model:selectedModels="selectedModels" v-model:selectedFeatures="selectedFeatures"
            v-model:selectedColors="selectedColors" />
        </div>

        <div class="col-lg-9">
          <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
            <span class="text-secondary fw-medium">{{ sortedProducts.length }} sản phẩm</span>

            <div class="d-flex align-items-center gap-2">
              <span class="small fw-bold text-uppercase text-dark">Sort by:</span>
              <select v-model="sortBy"
                class="form-select form-select-sm border-0 shadow-none w-auto fw-medium bg-transparent cursor-pointer">
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="alpha-asc">Alphabetically, A-Z</option>
                <option value="alpha-desc">Alphabetically, Z-A</option>
              </select>
            </div>
          </div>

          <div class="row g-4">
            <div v-if="isLoading" class="col-12 text-center py-5">
              <div class="spinner-border text-dark" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
              <p class="text-muted mt-2">Đang tải dữ liệu từ máy chủ...</p>
            </div>

            <div v-else-if="sortedProducts.length === 0" class="col-12 text-center py-5">
              <p class="text-muted">Không tìm thấy sản phẩm nào phù hợp với bộ lọc của bạn.</p>
              <button class="btn btn-outline-dark mt-2" @click="clearFilters">Xóa bộ lọc</button>
            </div>

            <div v-else class="col-6 col-md-4 col-xl-3" v-for="product in sortedProducts" :key="product.id">
              <ProductCard :product="product" />
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// CHÚ Ý: Bỏ import productsDB (Data giả) đi, chỉ giữ lại kiểu dữ liệu Product
// Sửa dòng import cũ thành dòng này
import { type Product, productsDB } from '../data/db'
import FilterSidebar from '../components/category/FilterSidebar.vue'
import ProductCard from '../components/category/ProductCard.vue'

const route = useRoute()

// ==========================================
// KẾT NỐI API BACKEND (SPRING BOOT) CỦA ÔNG
// ==========================================
const backendProducts = ref<Product[]>([])
const isLoading = ref(true)

const fetchProductsFromAPI = async () => {
  isLoading.value = true
  try {
    const response = await fetch('http://localhost:8080/api/public/products')
    if (!response.ok) throw new Error('Lỗi gọi API')

    let data = await response.json()

    console.log("Data 1 sản phẩm từ API là:", data[0])

    if (data.length === 0) {
      console.warn('Database rỗng. Dùng Data giả!')
      backendProducts.value = productsDB as unknown as Product[]
    } else {
      // BẮT ĐẦU "NẮN" DATA Ở ĐÂY
      // Ta sẽ duyệt qua từng sản phẩm API trả về và đổi tên biến cho khớp với Vue
      backendProducts.value = data.map((item: any) => {
        return {
          ...item, // Giữ lại toàn bộ data gốc của ông

          // Dưới đây là các biến thằng Vue CẦN. 
          // Nếu Backend của ông tên khác, ông sửa cái chữ ở vế phải nhé!
          id: item.id || item.productId,
          name: item.name || item.productName || item.title,
          price: Number(item.price || item.unitPrice || item.gia || 0),

          // Cái ảnh là quan trọng nhất, nếu API chưa có ảnh, tạm thời gán ảnh fake vào để nó hiện lên đã
          image: item.image || item.imageUrl || item.thumbnail || 'https://via.placeholder.com/300x400?text=No+Image',

          // Map danh mục/hãng (Dùng cho sidebar lọc)
          category: item.category || item.brand || item.hangSanXuat || 'All',
          type: item.type || item.loaiSanPham || '',
          colors: item.colors || item.mauSac || [],
          features: item.features || item.tinhNang || []
        }
      })
    }

  } catch (error) {
    console.warn("Lỗi API, dùng Data giả!", error)
    backendProducts.value = productsDB as unknown as Product[]
  } finally {
    isLoading.value = false
  }
}

// Chạy hàm lấy data ngay khi trang vừa bật lên
onMounted(() => {
  fetchProductsFromAPI()
})
// ==========================================


// 1. Phân tích Link (Lấy thông tin Danh mục)
const pageInfo = computed(() => {
  const path = route.path.toLowerCase()
  return {
    isCharging: path.includes('charging'),
    isAccessories: path.includes('accessories'),
    isScreen: path.includes('screen') || path.includes('protectors'),
    isPrivacy: path.includes('privacy'),
    // Ông bổ sung thêm các điều kiện lọc tiếng Việt ở dưới hàm baseProducts
  }
})

// 2. Lấy danh sách sản phẩm theo Trang
// 2. Lấy danh sách sản phẩm theo Trang
const baseProducts = computed<Product[]>(() => {
  const { isCharging, isAccessories, isScreen } = pageInfo.value
  const path = route.path.toLowerCase()
  
  // Lấy từ khóa từ thanh địa chỉ URL (VD: ?q=iphone)
  const searchQuery = (route.query.q as string)?.toLowerCase() || ''

  const filtered = backendProducts.value.filter(p => {
    const cat = p.category || '';
    const name = (p.name || '').toLowerCase();

    // =============== ĐÂY LÀ DÒNG CHẶN TÌM KIẾM ===============
    // Nếu khách có gõ tìm kiếm, nhưng tên máy KHÔNG chứa từ khóa đó -> Lọc bỏ luôn
    if (searchQuery && !name.includes(searchQuery)) return false;
    // =========================================================

    if (isCharging && !name.includes('sạc')) return false;
    if (isAccessories && cat !== 'Phụ kiện') return false;
    if (isScreen && !name.includes('cường lực') && !name.includes('kính')) return false;
    
    if (path.includes('iphone') && !name.includes('iphone')) return false;
    if (path.includes('samsung') && !name.includes('samsung')) return false;
    
    return true
  })
  return filtered as unknown as Product[]
})

// 3. Quản lý trạng thái bộ lọc
const selectedTypes = ref<string[]>([])
const selectedModels = ref<string[]>([])
const selectedFeatures = ref<string[]>([])
const selectedColors = ref<string[]>([])
const sortBy = ref('featured')

// Tạo danh sách Model và Type cho Sidebar tự động dựa trên Data thật
function createFilter(key: keyof Product) {
  const counts: Record<string, number> = {}
  baseProducts.value.forEach(p => {
    const val = p[key]
    if (!val) return
    const name = String(val)
    counts[name] = (counts[name] || 0) + 1
  })

  return Object.keys(counts).map(name => ({
    name,
    count: counts[name] || 0
  }))
}

const dynamicTypes = computed(() => createFilter('type'))
const dynamicPhoneModels = computed(() => createFilter('category'))

const clearFilters = () => {
  selectedTypes.value = []; selectedModels.value = []; selectedFeatures.value = []; selectedColors.value = [];
}

// 4. LOGIC LỌC TỔNG HỢP (Chạy trên Frontend cho mượt)
const sortedProducts = computed<Product[]>(() => {
  let res = [...baseProducts.value]

  // Lọc theo Type
  if (selectedTypes.value.length > 0) {
    res = res.filter(p => p.type && selectedTypes.value.some(t => t.trim().toLowerCase() === p.type.trim().toLowerCase()))
  }

  // Lọc theo Model
  if (selectedModels.value.length > 0) {
    res = res.filter(p => p.category && selectedModels.value.some(m => m.trim().toLowerCase() === p.category.trim().toLowerCase()))
  }

  // Lọc theo Tính năng
  if (selectedFeatures.value.length > 0) {
    res = res.filter(p => p.features && p.features.some(f => selectedFeatures.value.includes(f)))
  }

  // Lọc theo Màu sắc
  if (selectedColors.value.length > 0) {
    res = res.filter(p =>
      p.colors && p.colors.some(c =>
        selectedColors.value.some(sc => sc.toLowerCase() === c.toLowerCase())
      )
    )
  }

  // Sắp xếp
  switch (sortBy.value) {
    case 'price-asc': res.sort((a, b) => a.price - b.price); break;
    case 'price-desc': res.sort((a, b) => b.price - a.price); break;
    case 'alpha-asc': res.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'alpha-desc': res.sort((a, b) => b.name.localeCompare(a.name)); break;
    default: res.sort((a, b) => b.id - a.id); break;
  }

  return res as unknown as Product[]
})

// Reset khi đổi trang
watch(pageInfo, () => {
  clearFilters()
  sortBy.value = 'featured'
})
</script>