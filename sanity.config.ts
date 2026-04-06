import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { schema } from './src/sanity/schemaTypes'
import { projectId, dataset } from './src/sanity/env'
import { structure } from './src/sanity/structure'

export default defineConfig({
  basePath: '/admin',
  projectId,
  dataset,
  schema,
  document: {
    // This adds the "Open Preview" button (eye icon) to the top-right of your editor
    productionUrl: async (prev, context) => {
      const { document, getClient } = context
      const client = getClient({ apiVersion: '2024-03-24' })

      if (document._type === 'cityCourseLanding') {
        const params = { id: document._id }
        const query = `*[_id == $id][0] { 
          "courseSlug": course->slug.current, 
          "locationSlug": location->slug.current 
        }`
        const data = await client.fetch(query, params)

        if (data?.courseSlug && data?.locationSlug) {
          // Change this to your production URL if needed
          const host = window.location.hostname === 'localhost' ? 'http://localhost:3000' : 'https://studycubs.com'
          return `${host}/courses/${data.courseSlug}/${data.locationSlug}`
        }
      }

      if (document._type === 'course') {
        const query = `*[_id == $id][0] { "slug": slug.current }`
        const data = await client.fetch(query, { id: document._id })
        if (data?.slug) {
          const host = window.location.hostname === 'localhost' ? 'http://localhost:3000' : 'https://studycubs.com'
          return `${host}/courses/${data.slug}`
        }
      }

      return prev
    },
  },
  plugins: [
    deskTool({
      structure: structure,
    }),
    visionTool({defaultApiVersion: '2024-03-24'}),
  ],
})
