<template>
  <div class="py-12 max-w-350 mx-auto grid grid-cols-2 place-items-start">
    <div>
      <NuxtLink :to="firstLesson">
        Start the Course
      </NuxtLink>
      <ul class="space-y-2">
        <li v-for="chapter in courseData.chapters">
          <span :class="{ 'text-blue-500': $route.params.chapterSlug === chapter.slug }">
            {{ chapter.title }}
          </span>
          <ul>
            <li 
              v-for="lesson in chapter.lessons"
              class="pl-2">
              <NuxtLink 
                :to="`/course/${chapter.slug}/lesson/${lesson.slug}`"
                :class="{ 
                  'text-blue-500': `/course/${chapter.slug}/lesson/${lesson.slug}` === $route.fullPath }">
                {{ lesson.title }}
              </NuxtLink>
            </li>
          </ul>
        </li>
      </ul>
    </div>
    <div>
      <NuxtPage />
    </div>
  </div>
</template>

<script setup>
  const { courseData } = useCourse()

  const firstLesson = computed(() => {
    const chapter = courseData.value.chapters[0]
    const lesson = chapter.lessons[0]

    return {
      path: `/course/${chapter.slug}/lesson/${lesson.slug}`
    }
  })
</script>

<style scoped>

</style>