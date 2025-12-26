<script setup lang="ts">
import { Order } from '@/models/order'

const props = defineProps<{
  order: Order
}>()

function increaseItem(productId: number) {
  props.order.increase(productId)
}

function decreaseItem(productId: number) {
  props.order.decrease(productId)
}

function removeItem(productId: number) {
  props.order.removeItem(productId)
}

function clearOrder() {
  props.order.clear()
}
</script>

<template>
  <div class="order-summary">
    <h2>Order</h2>

    <div v-if="order.items.length === 0">
      No items
    </div>

    <ul>
      <li 
        v-for="item in order.items" 
        :key="item.product.id"
        class="order-item"
      >

        <span class="item-name">
          {{ item.product.name }}
        </span>

        <span class="item-qty">
          x{{ item.qty }}
        </span>

        <div class="actions">
          <button @click="increaseItem(item.product.id)"> ➕ </button>
          <button @click="decreaseItem(item.product.id)"> ➖ </button>
          <button @click="removeItem(item.product.id)"> ❌ </button>
        </div>
      </li>
    </ul>

    <div class="total">
      <span>total</span>
      <span>{{ order.total }} ฿ </span>
    </div>

    <!-- ปุ่มแดงล้างทั้งออเดอร์ -->
    <button
      v-if="order.items.length > 0"
      class="clear-btn"
      @click="clearOrder"
    >
      Clear Order
    </button>
  </div>
</template>

<style scoped>
.order-summary {
  width: 360px;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 14px;
  font-size: 14px;
}

/* list */
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

/* 1 แถว order */
.order-item {
  display: grid;
  grid-template-columns: 1fr 40px 110px;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

/* ชื่ออาหาร */
.item-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* จำนวน */
.item-qty {
  text-align: center;
  font-weight: bold;
}

/* ปุ่ม */
.actions {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
}

.actions button {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

/* รวมราคา */
.total {
  display: flex;
  justify-content: space-between;
  margin-top: 14px;
  font-size: 16px;
  font-weight: bold;
  border-top: 1px solid #ddd;
  padding-top: 10px;
}

/* ปุ่ม clear */
.clear-btn {
  width: 100%;
  margin-top: 12px;
  background: #e74c3c;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
}
</style>