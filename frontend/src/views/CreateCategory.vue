<script setup>
import { useMutation } from "@vue/apollo-composable";
import { reactive, ref } from "vue";
import { CreateCategoryMutation } from "../graphql/mutations";

const form = reactive({
  name: "",
});

const { mutate, loading, error } = useMutation(CreateCategoryMutation, () => ({
  variables: {
    name: form.name,
  },
}));

const handleSubmit = async () => {
  loading.value = true;
  try {
    await mutate();
    form.name = "";
  } catch (error) {
    console.error("Error creating category:", error);
  } finally {
    loading.value = false;
  }
};
</script>
<template>
  <div class="max-w-2xl mx-auto py-12 px-6">
    <div class="mb-8">
      <a
        href="/"
        class="group flex items-center text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
      >
        <span
          class="mr-2 transform group-hover:-translate-x-1 transition-transform"
          >&larr;</span
        >
        Back to Library
      </a>
    </div>

    <div class="mb-10">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">
        Create New Category
      </h1>
      <p class="mt-2 text-gray-500">
        Add a new genre or section to organize your book collection.
      </p>
    </div>

    <form
      @submit.prevent="handleSubmit"
      class="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
    >
      <div class="space-y-6">
        <div>
          <label
            for="category-name"
            class="block text-sm font-bold text-gray-700 mb-2"
          >
            Category Name
          </label>
          <input
            id="category-name"
            v-model="form.name"
            type="text"
            placeholder="e.g., Science Fiction, Personal Finance..."
            class="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 transition-all outline-none text-gray-900 shadow-inner"
            required
          />
        </div>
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
          :disabled="loading"
          class="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading">Creating...</span>
          <span v-else>Create Category</span>
        </button>
      </div>
    </form>
  </div>
</template>
