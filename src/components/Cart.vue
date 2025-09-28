<template>
  <div class="container my-5">
    <h2 class="text-center">Your Cart 🛒</h2>

    <div v-if="cartItems.length === 0" class="text-center mt-4">
      <p>Your cart is empty.</p>
    </div>

    <div v-else class="row g-3 mt-3">
      <div
        v-for="item in cartItems"
        :key="item.id"
        class="col-12 col-md-6 col-lg-4"
      >
        <div class="card h-100 shadow-sm">
          <img :src="item.img" class="card-img-top" :alt="item.name" />
          <div class="card-body text-center">
            <h5 class="card-title">{{ item.name }}</h5>
            <p class="card-text">{{ item.price }}</p>
            <button class="btn btn-danger" @click="removeFromCart(item.id)">
              Remove ❌
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

interface CartItem {
  id: number
  name: string
  price: string
  img: string
}

export default defineComponent({
  name: 'Cart',
  setup() {
    const cartItems = ref<CartItem[]>([])

    // Load items from localStorage
    cartItems.value = JSON.parse(localStorage.getItem('cart') || '[]')

    function removeFromCart(id: number) {
      cartItems.value = cartItems.value.filter(item => item.id !== id)
      localStorage.setItem('cart', JSON.stringify(cartItems.value))
    }

    return { cartItems, removeFromCart }
  }
})
</script>
