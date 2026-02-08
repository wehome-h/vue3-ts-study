<script setup lang="ts">
// 事件处理函数
const inputChange = (e: Event) => {
  // 使用断言将 e.target 转换为 HTMLInputElement 类型
  const target = e.target as HTMLInputElement;
  console.log(target.value);

  console.log((e.target as HTMLInputElement).value);
};

const handleClick = (e: Event) => {
  console.log(e.target as HTMLButtonElement);
};
</script>

<template>
  <div>
    <input type="text" @input="inputChange" />
    <button @click="handleClick">click</button>
  </div>
</template>

<style scoped></style>
