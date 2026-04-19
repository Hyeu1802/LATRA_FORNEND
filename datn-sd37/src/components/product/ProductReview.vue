<template>
  <div class="max-w-3xl mx-auto space-y-8 text-gray-800">
    
    <div class="glass-panel rounded-2xl p-6 shadow-sm">
      <h2 class="text-xl font-bold mb-4">Viết đánh giá của bạn</h2>
      <form @submit.prevent="submitReview" class="space-y-4">
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Chất lượng sản phẩm:</label>
          <div class="text-2xl cursor-pointer flex space-x-1">
            <i 
              v-for="i in 5" 
              :key="i"
              class="fa-solid fa-star transition-colors duration-200"
              :class="i <= currentRating ? 'text-yellow-400' : 'text-gray-300'"
              @click="setRating(i)"
            ></i>
          </div>
        </div>

        <div>
          <textarea 
            v-model="comment" 
            rows="3" 
            class="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none bg-white/50" 
            placeholder="Sản phẩm này thế nào? Chia sẻ cảm nhận của bạn nhé..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-full transition-all shadow-md transform hover:scale-105"
          :disabled="isLoading"
        >
          {{ isLoading ? 'Đang gửi...' : 'Gửi đánh giá' }}
        </button>
      </form>
    </div>

    <div>
      <h3 class="text-lg font-bold mb-4">Khách hàng nói gì ( {{ reviews.length }} )</h3>
      
      <div v-if="reviews.length === 0" class="text-gray-500 italic">
        Chưa có đánh giá nào. Hãy là người đầu tiên!
      </div>

      <div v-else class="space-y-4">
        <div v-for="review in reviews" :key="review.id" class="glass-panel rounded-xl p-5 shadow-sm flex space-x-4">
          <div class="flex-shrink-0">
            <div class="w-10 h-10 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
              {{ review.userName.charAt(0) }}
            </div>
          </div>
          <div class="flex-1">
            <div class="flex justify-between items-center mb-1">
              <h4 class="font-bold text-gray-900">{{ review.userName }}</h4>
              <span class="text-xs text-gray-500">{{ formatDate(review.createdAt) }}</span>
            </div>
            <div class="mb-2">
              <i 
                v-for="i in 5" 
                :key="i"
                class="fa-solid fa-star text-sm"
                :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-300'"
              ></i>
            </div>
            <p class="text-gray-700 text-sm leading-relaxed">{{ review.comment }}</p>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Nhận ID sản phẩm và ID user từ trang ngoài (ví dụ trang Chi tiết sản phẩm) truyền vào
const props = defineProps({
  productId: {
    type: Number,
    required: true
  },
  userId: {
    type: Number,
    required: true
  }
})

// State quản lý dữ liệu
const currentRating = ref(0)
const comment = ref('')
const reviews = ref([])
const isLoading = ref(false)

const API_URL = "http://localhost:8080/api"

// Hàm set số sao khi click
const setRating = (rating) => {
  currentRating.value = rating
}

// Hàm format ngày tháng
const formatDate = (dateString) => {
  const dateObj = new Date(dateString)
  return `${dateObj.toLocaleDateString('vi-VN')} ${dateObj.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`
}

// Hàm gọi API lấy danh sách bình luận
const fetchReviews = async () => {
  try {
    const response = await fetch(`${API_URL}/public/reviews/product/${props.productId}`)
    if (!response.ok) throw new Error("Lỗi fetch data")
    reviews.value = await response.json()
  } catch (error) {
    console.error("Không lấy được bình luận:", error)
  }
}

// Hàm gửi bình luận mới lên API
const submitReview = async () => {
  if (currentRating.value === 0) return alert("Ông chưa chọn số sao kìa!")
  if (!comment.value.trim()) return alert("Nhập vài dòng bình luận đi ông!")

  isLoading.value = true

  const payload = {
    productId: props.productId,
    userId: props.userId,
    rating: currentRating.value,
    comment: comment.value
  }

  try {
    const response = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (response.ok) {
      // Thành công thì reset form và tải lại danh sách
      currentRating.value = 0
      comment.value = ''
      await fetchReviews()
    } else {
      alert("Lỗi từ Server Backend!")
    }
  } catch (error) {
    alert("Không kết nối được API. Bật Spring Boot lên chưa?")
  } finally {
    isLoading.value = false
  }
}

// Tự động fetch data khi component được render
onMounted(() => {
  fetchReviews()
})
</script>

<style scoped>
/* Code CSS giới hạn chỉ ảnh hưởng trong file này (scoped) */
.glass-panel {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.5);
}
</style>