<template>
  <section class="hero-section text-white py-5" style="background-color: #343a40;">
    <div class="container text-center">
      <h1 class="display-4 fw-bold">Special Offers This Week!</h1>
      <p class="lead mb-4">Grab the best deals on electronics, fashion, and more.</p>
      <router-link to="/" class="btn btn-primary btn-lg me-2">Shop Now</router-link>
      <router-link to="/cart" class="btn btn-outline-light btn-lg">View Cart 🛒</router-link>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'HeroSection'
})
</script>



