import { StructureResolver } from 'sanity/desk'
import { LayoutIcon } from 'lucide-react'


export const structure: StructureResolver = (S) =>
  S.list()
    .title('StudyCubs Dashboard')
    .items([
      // SECTION 1: WEBSITE CONTENT
      S.listItem()
        .title('Site Overview')
        .child(S.document().schemaType('stat').documentId('site-stats')),
      
      S.divider(),
      
      // GROUP: CORE CONTENT (USING SHORTHANDS FOR BETTER STABILITY)
      S.documentTypeListItem('course').title('All Active Courses'),
      S.documentTypeListItem('stat').title('Landing Page Stats'),
      S.documentTypeListItem('testimonial').title('Student Reviews'),

      S.divider(),

      // SECTION: SEO & LOCAL GROWTH
      S.documentTypeListItem('cityCourseLanding').title('1. City-wise Content'),
      S.documentTypeListItem('location').title('2. Target Cities'),
      S.documentTypeListItem('seo').title('3. Global SEO Definitions'),

      S.listItem()
        .title('4. Published Landing Pages')
        .icon(LayoutIcon)
        .child(
          S.documentTypeList('cityCourseLanding')
            .title('All Published URLs')
            .child(documentId =>
              S.document()
                .documentId(documentId)
                .schemaType('cityCourseLanding')
            )
        ),

      S.divider(),


      // GROUP: BLOG CMS
      S.documentTypeListItem('post').title('All Published Stories'),
      S.documentTypeListItem('author').title('Our Writing Team'),
      S.documentTypeListItem('category').title('Blog Topic Tags'),

      S.divider(),

      // GROUP: LEGAL & POLICIES
      S.documentTypeListItem('legal').title('Legal Policies & Terms'),

      S.divider(),

      // GROUP: CONFIGURATION
      S.listItem()
        .title('Management')
        .child(
          S.list()
            .title('System Configurations')
            .items([
              ...S.documentTypeListItems().filter(
                (listItem) => !['post', 'author', 'category', 'course', 'stat', 'testimonial', 'legal', 'location', 'cityCourseLanding', 'seo'].includes(listItem.getId() || '')
              ),
            ])
        ),

    ])
