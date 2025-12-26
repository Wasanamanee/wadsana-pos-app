<script setup lang="ts">
import { Product } from '@/models/product'

defineProps<{
  products: Product[]
}>()

defineEmits<{
  (e: 'add', product: Product): void
}>()
</script>

<template>
  <div class="product-list">
    <h2>Menu</h2>

    <ul>
      <li
        v-for="product in products"
        :key="product.id"
        class="menu-item"
      >
        <span class="name">
          {{ product.name }}
        </span>

        <span class="price">
          {{ product.price }} ฿
        </span>

        <button
          class="add-btn"
          @click="$emit('add', product)"
        >
          Add
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.product-list {
  width: 320px;
}

/* list */
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* 1 แถวเมนู */
.menu-item {
  display: grid;
  grid-template-columns: 1fr 80px 70px;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

/* ชื่อเมนู */
.name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ราคา */
.price {
  text-align: right;
}

/* ปุ่ม Add */
.add-btn {
  width: 70px;
  height: 28px;
  background: #42b883;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.add-btn:hover {
  background: #369f6b;
}
</style>