export const useCourse = () => {
  const courseData = ref({ 
    chapters: [
      { 
        chapter: 1,
        title: 'Chapter 1',
        slug: 'chapter-1',
        lessons: [
          {
            lesson: 1,
            title: 'Lesson 1',
            slug: 'lesson-1',
          },
          {
            lesson: 2,
            title: 'Lesson 2',
            slug: 'lesson-2',
          },
          {
            lesson: 3,
            title: 'Lesson 3',
            slug: 'lesson-3',
          }
        ]
      },
      { 
        chapter: 2,
        title: 'Chapter 2',
        slug: 'chapter-2',
        lessons: [
          {
            lesson: 1,
            title: 'Lesson 1',
            slug: 'lesson-1',
          },
          {
            lesson: 2,
            title: 'Lesson 2',
            slug: 'lesson-2',
          },
          {
            lesson: 3,
            title: 'Lesson 3',
            slug: 'lesson-3',
          }
        ]
      },
    ]
  })
  return {
    courseData
  }
}