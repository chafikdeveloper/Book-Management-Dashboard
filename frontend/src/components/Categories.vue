<script setup>
import { useQuery } from "@vue/apollo-composable";

import { CategoriesQuery } from "../graphql/queries";
import { computed } from "vue";

defineProps({
  selectedId: String
})

const emit = defineEmits(['select-category'])

const selectCategory = (category) => {
  emit('select-category', category);
  
}

const { result, loading, error } = useQuery(CategoriesQuery);
const categories = computed(() => {
  return result.value?.categories || [];
})
</script>

<template>
  <div v-if="loading" class="p-6 text-gray-400">Loading categories...</div>
  <div v-else-if="error" class="p-6 text-red-500 text-sm">Error loading categories</div>
  
  <div v-else class="flex flex-col h-[calc(100vh-4rem)]"> 
    
    <div class="flex-none px-3 mb-4">
      <h3 class="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Library
      </h3>
    </div>

    <div class="grow overflow-y-auto px-1 space-y-1 scrollbar-thin scrollbar-thumb-gray-200">
      <button 
        v-for="cat in [{id: 'all', name: 'All Books'}, {id: 'featured', name: 'Featured Books'}, ...categories]" 
        :key="cat.id"
        @click="selectCategory(cat.id.toString())"
        :class="[
          'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors',
          selectedId === cat.id.toString() 
            ? 'bg-blue-50 text-blue-700' 
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        ]"
      >
        {{ cat.name }}
      </button>
    </div>

    <div class="flex-none pt-6 mt-4 border-t border-gray-100 flex flex-col space-y-1">
      <h3 class="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Manage
      </h3>
      
      <RouterLink to="/books/create" class="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all group">
        <span class="mr-2 text-lg leading-none group-hover:scale-110 transition-transform text-blue-500">+</span>
        Add New Book
      </RouterLink>

      <RouterLink to="/categories/create" class="flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all group">
        <span class="mr-2 text-lg leading-none group-hover:scale-110 transition-transform text-blue-500">+</span>
        Add Category
      </RouterLink>
    </div>
  </div>
</template>