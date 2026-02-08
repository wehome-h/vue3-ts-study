<script setup lang="ts">
import { computed, ref } from "vue";

const count = ref(100);
const doubleCount = computed(() => count.value * 2);

type Item = {
  id: string;
  name: string;
  price: number;
};
const list = ref<Item[]>([
  { id: "1001", name: "男子", price: 888 },
  { id: "1002", name: "女鞋", price: 555 },
  { id: "1003", name: "衬衫", price: 400 },
]);
const filterList = computed(() => list.value.filter((item) => item.price > 500));
</script>

<template>
  <div>
    <p>{{ doubleCount.toFixed(2) }}</p>
    <ul>
      <li v-for="item in filterList" :key="item.id">{{ item.name }} - {{ item.price }}</li>
    </ul>
  </div>
</template>

<style scoped></style>
