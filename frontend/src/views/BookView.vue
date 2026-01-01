<script setup>
import { useMutation, useQuery } from "@vue/apollo-composable";

import { BookQuery } from "../graphql/queries";
import { DeleteBookMutation } from "../graphql/mutations";
import { useRouter } from "vue-router";

const router = useRouter()

const props = defineProps({
  id: String,
});

const { result, loading, error } = useQuery(BookQuery, { bookId: props.id });

const { mutate } = useMutation(DeleteBookMutation, () => ({
  variables: {
    id: props.id
  }
}))

const editBook = () => {
  router.push({
    path: '/books/create',
    query: {
      bookId: props.id
    }
  })
}

const deleteBook = async () => {
  try {
    await mutate();
    router.push('/');
  } catch (error) {
    console.error("Error deleting Book", error);
  }
}
</script>

<template>
  <div v-if="loading" class="flex justify-center items-center min-h-screen font-medium text-gray-500">
    Loading...
  </div>
  
  <div v-else-if="error" class="m-8 p-4 bg-red-50 text-red-700 rounded-lg">
    {{ error }}
  </div>

  <div v-else class="max-w-6xl mx-auto px-6 py-12">
    <div class="flex items-center justify-between mb-10">
      <a href="/" class="group flex items-center text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors">
        <span class="mr-2 transform group-hover:-translate-x-1 transition-transform">&larr;</span> Back to Library
      </a>
      <div class="flex items-center gap-8">
        <button @click="editBook" class="text-orange-500 font-bold text-sm cursor-pointer">Edit</button>
        <button @click="deleteBook" class="text-red-500 font-bold text-sm cursor-pointer">Delete</button>
      </div>
    </div>

    <div class="flex flex-col md:flex-row gap-12 lg:gap-20">
      <div class="shrink-0">
        <img 
          :src="result.book?.image_url" 
          :alt="result.book.title" 
          class="w-48 md:w-64 rounded-lg shadow-xl object-cover border border-gray-100"
        >
      </div>

      <div class="flex flex-col">
        <div class="flex flex-wrap items-center gap-4 mb-3">
          <h1 class="text-4xl font-extrabold text-gray-900 leading-tight">
            {{ result.book.title }}
          </h1>
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
            {{ result.book.category.name }}
          </span>
        </div>

        <p class="text-xl text-gray-600 mb-6">
          By <a href="#" class="font-semibold text-gray-900 hover:underline decoration-blue-500 underline-offset-4">{{ result.book.author }}</a>
        </p>

        <div class="prose prose-blue text-gray-700 max-w-2xl leading-relaxed mb-8">
          {{ result.book.description }}
        </div>

        <div>
          <a 
            :href="result.book.link" 
            class="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            Visit Website
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
