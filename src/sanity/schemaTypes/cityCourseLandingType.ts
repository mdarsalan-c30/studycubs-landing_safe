import {defineField, defineType} from 'sanity'

export const cityCourseLandingType = defineType({
  name: 'cityCourseLanding',
  title: 'City-Specific Course Landing',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Internal Admin Title',
      type: 'string',
      description: 'Format: studycubs.com/courses/[course-slug]/[city-slug]',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'previewUrl',
      title: 'How to view this page?',
      type: 'string',
      readOnly: true,
      description: 'Once published, your page will be live at: https://studycubs.com/courses/[course-slug]/[location-slug]',
      initialValue: 'Check the URL pattern above after selecting Course and City.',
    }),

    defineField({
      name: 'course',
      title: 'Select Course',
      type: 'reference',
      to: [{type: 'course'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Select City/Location',
      type: 'reference',
      to: [{type: 'location'}],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO Overrides',
      type: 'seo',
    }),
    defineField({
      name: 'body',
      title: 'Unique City Content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
          ],
        },
        {type: 'image'}
      ],
    }),
    defineField({
      name: 'faqs',
      title: 'City-Specific FAQs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'question', type: 'string'},
            {name: 'answer', type: 'text'},
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      courseTitle: 'course.title',
      locationName: 'location.name',
      courseSlug: 'course.slug.current',
      locationSlug: 'location.slug.current',
    },
    prepare({title, courseTitle, locationName, courseSlug, locationSlug}) {
      return {
        title: title || `${courseTitle} in ${locationName}`,
        subtitle: courseSlug && locationSlug ? `/courses/${courseSlug}/${locationSlug}` : `SEO Landing for ${locationName}`,
      }
    },

  },
})
