<script setup>
import { ref, watch } from 'vue';
import Categories from '../components/Categories.vue'
import Books from '../components/Books.vue'

const category = ref('all');
const searchValue = ref('');
const debouncedSearch = ref('');

let timeout = null;
watch(searchValue, (newVal) => {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    debouncedSearch.value = newVal;
  }, 300);
});

const updateCategory = (selectedCategory) => {
  category.value = selectedCategory;
}
</script>

<template>
  <div class="flex w-full bg-gray-100 h-screen overflow-hidden">
    <aside class="w-2/12 bg-white shadow-md flex-none sticky top-0 h-full border-r border-gray-200">
      <div class="p-8 h-full">
        <Categories @select-category="updateCategory" :selected-id="category" />
      </div>
    </aside>

    <main class="w-10/12 flex flex-col h-full">
      <header class="flex-none px-12 py-6">
        <div class="max-w-4xl relative">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input 
            type="text" 
            v-model="searchValue"
            placeholder="Search by title, author..." 
            class="w-full pl-10 pr-4 py-3 bg-white border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none text-sm"
          />
        </div>
      </header>

      <section class="grow overflow-y-auto px-12 py-6">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-gray-800">Explore Books</h2>
          <p class="text-sm text-gray-500">Showing all results for your library</p>
        </div>
        
        <Books :selectedCategory="category" :searchTerm="debouncedSearch" />
      </section>
    </main>
  </div>
</template>