<template>
  <div class="mx-auto max-w-xl py-12 flex flex-col gap-4">
    <NuxtLink @click="nextPage">
      Next Page
    </NuxtLink>

    <div class="space-x-3">
      <button 
        @click="store.changeColor"
        class="bg-green-500 hover:bg-green-600 duration-300 ease-in-out text-white px-3 py-1 w-24 rounded-md cursor-pointer">
        Set Color
      </button>
  
      <button 
        @click="store.increase"
        class="bg-green-500 hover:bg-green-600 duration-300 ease-in-out text-white px-3 py-1 w-24 rounded-md cursor-pointer">
        Increase
      </button>
  
      <button 
        @click="store.decrease"
        class="bg-green-500 hover:bg-green-600 duration-300 ease-in-out text-white px-3 py-1 w-24 rounded-md cursor-pointer">
        Decrease
      </button>
    </div>

    <div 
      class="h-12 w-0 duration-300 ease-in-out"
      :class="store.color ? 'bg-green-500 ' : 'bg-red-500 '"
      :style="{
        width: store.width + '%',
      }"
      >
      {{ store.width }}
    </div>
  </div>
</template>

<script setup>
  import { useStore } from '@/store/store'

  const store = useStore()

  function nextPage() {
    navigateTo('/bar')
    store.increase()
  }
</script>

<style scoped>

</style>