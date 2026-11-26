<template>
  <div>
    <h1>Form Binding</h1>

    <h1>Form create Book</h1>
    <form @submit.prevent="handleCreateBook">
      <div>
        <label for="title">Title:</label>
        <input type="text" id="title" v-model="book.title" />
      </div>

      <div>
        <label for="author">Author:</label>
        <input type="text" id="author" v-model="book.author" />
      </div>

      <button type="submit">Create Book</button>
    </form>

    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in books">
          <td>{{ book.title }}</td>
          <td>{{ book.author }}</td>
          <td>
            <router-link :to="`/book-detail/${book.id}`">Detail</router-link>
          </td>

        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from "axios";
import { onMounted, reactive, ref } from "vue";
// B1: Lấy dữ liệu từ form  lưu vào biến reactive Book
const book = reactive({
  title: "",
  author: "",
});
const handleCreateBook = async () => {
  try {
    const { data } = await axios.post("http://localhost:3000/books", book);
    return data;
  } catch (error) {
    console.log(error);
  }
};
const books = ref();

onMounted(async () => {
  const { data } = await axios.get("http://localhost:3000/books");
  books.value = data;
});
</script>

<style scoped></style>
