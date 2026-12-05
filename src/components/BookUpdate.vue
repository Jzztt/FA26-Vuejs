<template>
  <div>
    <h1>Book Update</h1>
    <form @submit.prevent="handleUpdateBook">
      <div>
        <label for="title">Title:</label>
        <input type="text" id="title" v-model="book.title" />
      </div>

      <div>
        <label for="author">Author:</label>
        <input type="text" id="author" v-model="book.author" />
      </div>

      <button type="submit">Update Book</button>
    </form>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();
const id = route.params.id;
const book = ref({
  title: "",
  author: "",
});

const getBookById = async (id) => {
  try {
    const { data } = await axios.get(`http://localhost:3000/books/${id}`);
    book.value = data;
  } catch (error) {
    console.error("Error fetching book detail:", error);
  }
};
const handleUpdateBook = async () => {
  try {
    await axios.put(`http://localhost:3000/books/${id}`, book.value);
    router.push('/form-binding')
  } catch (error) {
    console.log(error);
  }
};

onMounted(() => {
  getBookById(id);
});
</script>

<style scoped></style>
