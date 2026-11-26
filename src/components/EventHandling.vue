<template>
  <div>
    <h1>Event Handling</h1>
    <p>{{ message }}</p>
    <!-- Event handling with a method -->
    <!-- Tách logic của hàm ra phần script -->
    <button @click="toggleMessage()">Click</button>
    <!-- Inline event handling -->
    <!-- Gán sự kiện (logic của hàm) trực tiếp vào thuộc tính @click -->
    <button @click="count++">Count: {{ count }}</button>

    <p>{{ name }}</p>
    <!-- Event handling with a method have parameters -->
    <button @click="changeName('Thành')">Change</button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const message = ref("");
const count = ref(0);
const name = ref("Hien");
const changeName = (newName) => {
  name.value = newName;
};
const toggleMessage = () => {
  message.value = "Hello World";
};
</script>

<style scoped></style>
