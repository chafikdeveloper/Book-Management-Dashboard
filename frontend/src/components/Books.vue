<script setup>
import { computed } from "vue";
import { useQuery } from "@vue/apollo-composable";
import { BooksQuery, searchQuery } from "../graphql/queries";

const props = defineProps({
  searchTerm: String,
  selectedCategory: {
    type: String,
    default: "all",
  },
});

const currentQuery = computed(() => {
  return props.searchTerm && props.searchTerm.trim() !== '' ? searchQuery : BooksQuery;
});

const variables = computed(() => ({
  search: props.searchTerm
}));

const { result, loading } = useQuery(currentQuery, variables);

const displayedBooks = computed(() => {
  if (!result.value) return [];

  const isSearching = props.searchTerm && props.searchTerm.trim() !== '';
  const data = isSearching ? result.value.search : result.value.books;

  if (!data) return [];

  if (isSearching || props.selectedCategory === "all") {
    return data;
  }

  if (props.selectedCategory === "featured") {
    return data.filter((b) => b.featured === true);
  }

  return data.filter((b) => String(b.category.id) === String(props.selectedCategory));
});
</script>

<template>
  <div v-if="loading" class="flex justify-center py-20">
    <div class="animate-pulse text-gray-400 font-medium">Loading library...</div>
  </div>

  <div
    v-else-if="displayedBooks.length > 0"
    class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-12"
  >
    <div
      v-for="book in displayedBooks"
      :key="book.id"
      class="group flex flex-col"
    >
      <a
        :href="`books/${book.id}`"
        class="relative mb-4 block overflow-hidden rounded-sm shadow-md transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
      >
        <img
          :src="book.image_url"
          class="aspect-2/3 w-full object-cover bg-gray-200"
          :alt="book.title"
        />
      </a>

      <div class="flex flex-col space-y-1">
        <a
          :href="`books/${book.id}`"
          class="text-sm font-bold text-gray-900 line-clamp-2 hover:text-blue-600 leading-snug transition-colors"
        >
          {{ book.title }}
        </a>
        <p class="text-xs text-gray-500">
          By
          <a
            href="#"
            class="text-gray-700 hover:text-blue-600 hover:underline transition-colors"
          >
            {{ book.author }}
          </a>
        </p>
      </div>
    </div>
  </div>

  <div
    v-else
    class="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-200"
  >
    <p class="text-gray-500">No books found matching your criteria.</p>
  </div>
</template>