<template>
  <div class="p-12 max-w-5xl mx-auto space-y-2">
    <form
      @submit.prevent="addTask()" 
      class="flex gap-4">
      <input 
        type="text"
        class="border border-gray-300 rounded-md w-full px-1"
        v-model="task">
        <button 
          type="submit"
          class="rounded-md bg-green-500 text-white hover:bg-green-600 duration-300 ease-in-out px-2 py-1 flex-none cursor-pointer">
          Add Task
        </button>
    </form>

    <ul>
      <li 
        v-if="tasks"
        v-for="task in tasks"
        class="flex justify-between space-y-3">
        <span
          :class="{ 'line-through' : task.done}">
          {{ task.task }}
        </span>
        <div class="space-x-2">
          <button
            @click="checkTask(task.id)"
            class="cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6" :class="task.done ? 'text-green-500' : 'text-yellow-500'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </button>
          <button
            @click="deleteTask(task.id)"
            class="cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-red-500">
              <path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </button>
        </div>
      </li>
    </ul>
    <pre>{{ tasks }}</pre>
  </div>
</template>

<script setup>
  const task = ref('')
  const tasks = ref([])

  function addTask() {
    if(task.value)
    tasks.value.push({ task: task.value, id: Math.random().toString(), done: false })
  }

  function checkTask(id) {
    const task = tasks.value.find(t => t.id === id)
    task.done = !task.done
  }

  function deleteTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)

    if(index !== -1) {
      tasks.value.splice(index, 1)
    }
  }
</script>

<style scoped>

</style>