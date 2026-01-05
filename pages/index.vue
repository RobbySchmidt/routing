<template>
  <div class="px-4 py-12">
    <form 
      @submit.prevent="addTask"
      class="flex gap-4">
      <input 
        v-model="task"
        class="border border-gray-300 rounded-sm w-full"
        type="text">
      <button
        type="submit"
        class="rounded-sm bg-green-500 text-white px-2 py-1 cursor-pointer">
        Add
      </button>
    </form>

    <div>
      <ul class="space-y-2 py-2">
        <li 
          v-for="task in tasks"
          class="flex justify-between">
          <span 
            :class="task.done ? 'line-through' : ''">
            {{ task.task }}
          </span>
          <div class="space-x-4">
            <button
              @click="taskDone(task.id)" 
              class="rounded-sm text-white px-2 py-1 cursor-pointer"
              :class="task.done ? 'bg-green-500' : 'bg-yellow-500'">
              {{ task.done ? 'uncheck' : 'check' }}
            </button>
            <button
              @click="taskDelete(task.id)" 
              class="rounded-sm bg-red-500 text-white px-2 py-1 cursor-pointer">
              delete
            </button>
          </div>
        </li>
      </ul>
    </div>
    <pre>{{ tasks }}</pre>
  </div>
</template>

<script setup lang="ts">
  const task = ref<string>('')

  interface TaskItem {
    task: string,
    id: string,
    done: boolean
  }

  const tasks = ref<TaskItem[]>([])

  function addTask(): void {
    if(task.value)
    tasks.value.push({ task: task.value, id: Math.random().toString(), done: false })

    task.value = ''
  }

  function taskDone(id: string): void {
    const task = tasks.value.find(t => t.id === id)

    if(task)

    task.done = !task.done
  }

  function taskDelete(id: string): void {
    const index = tasks.value.findIndex(t => t.id === id)

    if(index !== -1) {
      tasks.value.splice(index, 1)
    }
  }
</script>

<style scoped>
 
</style>