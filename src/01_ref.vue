<script setup lang="ts">
import { ref } from "vue";
// 1. 简单数据 类型推导
const count = ref(100);

count.value = 200;
count.value = "100"; // 报错

// 2. 复杂类型 泛型函数
const year = ref<number | string>(2024);
year.value = "2025";
year.value = 2026;

// 思考题
/**
 * [
 *   { id: "1001", name: "男士鞋子", price: 280 },
 *   { id: "1002", name: "男士卫衣", price: 180 }
 * ]
 */
type Item = {
  id: string;
  name: string;
  price: number;
};

const list = ref<Item[]>([]);

list.value = [
  { id: "1001", name: "男士鞋子", price: 280 },
  { id: "1002", name: "男士卫衣", price: 180 },
];
</script>

<template>
  <div>
    <ul>
      <li v-for="item in list" :key="item.id">{{ item.name }}</li>
    </ul>
  </div>
</template>

<style scoped></style>
