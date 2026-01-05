<template>
  <div class="py-12 mx-auto max-w-md space-y-2">
    <div class="bg-gray-300 w-full h-2 rounded-md overflow-hidden">
      <div 
        class="h-2 rounded-md duration-300 ease-in-out"
        :style="{
          width: bar + '%',
          backgroundColor: barColor
        }">
      </div>
    </div>
    <div class="space-x-2">
      <button
        @click="increase"
        class="bg-green-500 hover:bg-green-600 duration-300 ease-in-out text-white px-3 py-1 w-24 rounded-md cursor-pointer">
        up
      </button>
      <button 
        @click="decrease"
        class="bg-green-500 hover:bg-green-600 duration-300 ease-in-out text-white px-3 py-1 w-24 rounded-md cursor-pointer">
        down
      </button>

      <div class="space-x-3 my-3">
        <NuxtLink to="/store">
          Back
        </NuxtLink>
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
  </div>
</template>

<script setup>
  const bar = ref(30)

  function increase() {
    if(bar.value < 100)
    bar.value = bar.value + 10
  }

  function decrease() {
    if(bar.value > 0)
    bar.value = bar.value - 10
  }

  const barColor = computed(() => {
    if(bar.value < 34) {
      return '#00c951'
    }

    if(bar.value < 67) {
      return '#efb100'
    }

    else {
      return '#fb2c36'
    }
  })

  import { useStore } from '@/store/store'

  const store = useStore()
</script>

<style scoped>

</style>