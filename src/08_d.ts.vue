<script setup lang="ts">
import { ref } from "vue";

/**
 * .ts文件
 *    1. 既可以包含类型信息也可以写逻辑代码
 *    2. 可以编译为js文件
 *
 * .d.ts文件
 *    1. 只能包含类型信息 不可以写逻辑代码
 *    2. 不会被编译为js文件 仅做类型校验检查
 */

// 导入共享类型
import type { Goods } from "./types/data";

// 定义商品数据
const goods = ref<Goods[]>([]);

// 模拟获取商品数据的函数
function fetchGoods() {
  goods.value = [
    { id: 1, name: "商品A" },
    { id: 2, name: "商品B" },
    { id: 3, name: "商品C" },
  ];
}

setTimeout(() => {
  fetchGoods();
}, 3000);
</script>

<template>
  <div>
    <ul>
      <li v-for="item in goods" :key="item.id">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<style scoped></style>
