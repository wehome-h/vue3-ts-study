<script setup lang="ts">
import { ref, onMounted, useTemplateRef } from "vue";

// 使用 ref 获取模板中的输入框元素
const elRef = ref<HTMLInputElement | null>(null);

onMounted(() => {
  elRef.value?.focus();
});

// 使用自定义的 useTemplateRef 组合函数
const inputRef = useTemplateRef<HTMLInputElement>("input");

onMounted(() => {
  // 可选链操作符
  // inputRef.value?.focus();

  // 非空断言操作符
  inputRef.value!.focus();
});

const aRef = useTemplateRef<HTMLAnchorElement>("a");
onMounted(() => {
  console.log(aRef.value?.href);
});
</script>

<template>
  <div>
    <input type="text" ref="elRef" />
    <br />
    <input type="text" ref="input" />
    <br />
    <a href="javascript:;" ref="a">a element</a>
  </div>
</template>

<style scoped></style>
