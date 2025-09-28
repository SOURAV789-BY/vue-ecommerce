<template>
  <div class="container my-5">
    <h2 class="text-center mb-4">Our Products</h2>

    <div class="row g-4">
      <div
        v-for="product in products"
        :key="product.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <div class="card h-100 shadow-sm">
          <img
            :src="product.img"
            class="card-img-top"
            :alt="product.name"
          />
          <div class="card-body text-center">
            <h5 class="card-title">{{ product.name }}</h5>
            <p class="card-text text-muted">{{ product.price }}</p>
            <button class="btn btn-primary">Add to Cart 🛒</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">

import { defineComponent } from 'vue'

interface Product {
  id: number
  name: string
  price: string
  img: string
}

export default defineComponent({
  name: 'ProductsGrid',
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Smartphone',
          price: '₹12,999',
          img: 'https://via.placeholder.com/200x200?text=Smartphone'
        },
        {
          id: 2,
          name: 'Headphones',
          price: '₹1,499',
          img: 'https://via.placeholder.com/200x200?text=Headphones'
        },
        {
          id: 3,
          name: 'Shoes',
          price: '₹2,999',
          img: 'https://via.placeholder.com/200x200?text=Shoes'
        },
        {
          id: 4,
          name: 'Watch',
          price: '₹3,499',
          img: 'https://via.placeholder.com/200x200?text=Watch'
        }
      ] as Product[]
    }
  }
})
</script>
