<template>
  <div>
    <div 
      v-if="chapter && lesson">
      <h1>{{ chapter.title }}</h1>
      <h2>{{ lesson.title }}</h2>
    </div>
  </div>
</template>

<script setup>
  const { courseData } = useCourse()
  const { params } = useRoute()

  const chapter = computed(() => {
    return courseData.value.chapters.find(c => c.slug === params.chapterSlug)
  })

  const lesson = computed(() => {
    return chapter.value.lessons.find(l => l.slug === params.lessonSlug)
  })
</script>

<style scoped>

</style>