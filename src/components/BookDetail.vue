<template>
  <div>
    <h1>Book Detail</h1>
    <div v-if="book">
      <p>{{ book.title }}</p>
      <p>{{ book.author }}</p>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const id = route.params.id;
const book = ref();
const getBookDetail = async (id) => {
  try {
    const { data } = await axios.get(`http://localhost:3000/books/${id}`);
    book.value = data;
  } catch (error) {
    console.error("Error fetching book detail:", error);
  }
};
onMounted(() => {
  getBookDetail(id);
});
</script>

<style lang="scss" scoped></style>
