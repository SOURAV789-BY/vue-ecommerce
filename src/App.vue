<template>
  <div>
    <Header />
    <router-view />
    <main class="container mt-5">
      <h1 class="text-center">Welcome to HindBazar 🛍️</h1>
    </main>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import Header from './components/Header.vue'
import ProductsGrid from './components/ProductsGrid.vue'
import Cart from './components/Cart.vue'
import Home from './Pages/Home.vue'

export default defineComponent({
  name: 'App',
  components: { Header, ProductsGrid , Cart , Home }
})
</script>
