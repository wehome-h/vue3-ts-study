<script setup lang="ts">
type BtnType = "primary" | "success" | "danger" | "warning";
type Props = {
  color: string;
  size?: string;
  btnType?: BtnType;
};

const props = withDefaults(defineProps<Props>(), {
  size: "middle",
  btnType: "primary",
});

console.log(props.btnType);
</script>

<template>
  <div>
    <button>button</button>
  </div>
</template>

<style scoped></style>
