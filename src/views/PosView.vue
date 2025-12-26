<script setup lang="ts">
import { ref } from 'vue'
import { Product } from '@/models/product'
import { Order } from '@/models/order'

import ProductList from '@/components/ProductList.vue'
import OrderSummary from '@/components/OrderSummary.vue'

const products = [
  new Product(1, 'Som Tam', 60),
  new Product(2, 'Larb Moo', 70),
  new Product(3, 'Tom Yum', 75),
  new Product(4, 'Fried Rice', 50),
  new Product(5, 'Pad Thai', 80),
  new Product(6, 'Sticky rice', 20),
  new Product(7, 'Jasmine rice', 20)
]

const order = ref(new Order())

function addToCart(product: Product) {
  order.value.add(product)
}
</script>

<template>
  <div class="pos-page">
    <h1 class="title">Wadsana POS</h1>

    <div class="pos-layout">
      <ProductList
        :products="products"
        @add="addToCart"
      />

      <OrderSummary
        :order="order"
      />
    </div>
  </div>
</template>

<style scoped>
.pos-page {
  padding: 50px;
}

.title {
  text-align: center;
  margin-bottom: 75px;
}

.pos-layout {
  display: flex;
  gap: 20px;
  justify-content: center;
}
</style>