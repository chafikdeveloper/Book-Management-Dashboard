<script setup>
import { useMutation, useQuery } from "@vue/apollo-composable";
import { reactive, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { BookQuery, CategoriesQuery } from "../graphql/queries";
import { CreateBookMutation, UpdateBookMutation } from "../graphql/mutations";

// 1. Router & Route Setup
const route = useRoute();
const router = useRouter();
const bookId = computed(() => route.query.bookId);
const isEditing = computed(() => !!bookId.value);

// 2. Form State
const form = reactive({
  title: "",
  author: "",
  description: "",
  image_url: "",
  link: "",
  featured: false,
  category_id: "",
});

// 3. Load Categories
const { result: categoriesResult } = useQuery(CategoriesQuery);

// 4. Fetch Book Data
// Note: We use the result directly in a watcher
const { result: bookResult, loading: fetchingBook } = useQuery(
  BookQuery, 
  () => ({ bookId: bookId.value }), 
  () => ({ enabled: isEditing.value })
);

// 5. The "Async Initializer" using a Watcher
// This watches bookResult and fills the form as soon as data arrives
watch(bookResult, (newVal) => {
  if (newVal?.book) {
    const b = newVal.book;
    form.title = b.title || "";
    form.author = b.author || "";
    form.description = b.description || "";
    form.image_url = b.image_url || "";
    form.link = b.link || "";
    form.featured = b.featured || false;
    form.category_id = b.category?.id;
  }
}, { immediate: true }); 
// 'immediate' handles cases where data might already be in cache

// 6. Mutations
const { mutate: createMutate, loading: creating } = useMutation(CreateBookMutation);
const { mutate: updateMutate, loading: updating } = useMutation(UpdateBookMutation);

const isSubmitting = computed(() => creating.value || updating.value || fetchingBook.value);

// 7. Handle Submit Logic
const handleSubmit = async () => {
  try {
    const variables = { ...form };
    
    
    if (isEditing.value) {
      await updateMutate({ id: bookId.value, ...variables } 
      );
    } else {
      await createMutate(variables);
    }
    
    router.push('/');
  } catch (error) {
    console.error("Error saving book:", error);
  }
};
</script>

<template>
  <div class="max-w-3xl mx-auto py-12 px-6">
    <div class="mb-8">
      <button
        @click="$router.back()"
        class="group flex items-center text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
      >
        <span
          class="mr-2 transform group-hover:-translate-x-1 transition-transform"
          >&larr;</span
        >
        Back
      </button>
    </div>

    <div class="mb-10">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
        {{ isEditing ? "Edit Book" : "Add New Book" }}
      </h1>
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6"
    >
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="md:col-span-2">
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Book Title</label
          >
          <input
            v-model="form.title"
            type="text"
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Author</label
          >
          <input
            v-model="form.author"
            type="text"
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Category</label
          >
          <select
            v-model="form.category_id"
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner"
            required
          >
            <option disabled>Select a category</option>
            <option
              v-for="cat in categoriesResult?.categories"
              :key="cat.id"
              :value="cat.id"
              :selected="cat.id === form.category_id"
            >
              {{ cat.name }}
            </option>
          </select>
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Image URL</label
          >
          <input
            v-model="form.image_url"
            type="url"
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner"
          />
        </div>

        <div class="md:col-span-2">
          <label class="block text-sm font-bold text-gray-700 mb-2"
            >Purchase/Visit Link</label
          >
          <input
            v-model="form.link"
            type="url"
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner overflow-y-auto"
          />
        </div>
      </div>

      <div>
        <label class="block text-sm font-bold text-gray-700 mb-2"
          >Description</label
        >
        <textarea
          v-model="form.description"
          rows="5"
          class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none shadow-inner resize-none"
        ></textarea>
      </div>

      <div class="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
        <input
          id="featured"
          v-model="form.featured"
          type="checkbox"
          class="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
        />
        <label
          for="featured"
          class="text-sm font-bold text-blue-900 cursor-pointer"
          >Mark as Featured Book</label
        >
      </div>

      <div class="mt-10 flex items-center justify-end gap-4">
        <button
          type="button"
          @click="$router.back()"
          class="px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          :disabled="isActionLoading"
          class="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          {{ loading ? "Saving..." : isEditing ? "Update Book" : "Add Book" }}
        </button>
      </div>
    </form>
  </div>
</template>
