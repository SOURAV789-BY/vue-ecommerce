<template>
  <div>
    <HeroSection />
    <ProductsGrid />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import HeroSection from '../components/HeroSection.vue'
import ProductsGrid from '../components/ProductsGrid.vue'

export default defineComponent({
  name: 'Home',
  components: { HeroSection, ProductsGrid }
})
</script>
