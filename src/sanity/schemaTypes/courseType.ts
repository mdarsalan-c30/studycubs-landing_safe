import {defineField, defineType} from 'sanity'
import {BookOpenIcon, InfoIcon, ListIcon, DollarSignIcon, SearchIcon} from 'lucide-react'

export const courseType = defineType({
  name: 'course',
  title: 'Course Listing',
  type: 'document',
  icon: BookOpenIcon,
  groups: [
    {
      name: 'basic',
      title: 'Basic Info',
      icon: InfoIcon,
      default: true,
    },
    {
      name: 'details',
      title: 'Course Details',
      icon: ListIcon,
    },
    {
      name: 'seo',
      title: 'SEO & Search',
      icon: SearchIcon,
    },
    {
      name: 'pricing',
      title: 'Pricing & Setup',
      icon: DollarSignIcon,
    },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      group: 'basic',
      validation: (rule) => rule.required(),
      description: 'The name of the course as it appears on the website',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'basic',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      group: 'seo',
      title: 'SEO Settings',
    }),
    defineField({
      name: 'image',
      type: 'image',
      group: 'basic',
      options: {hotspot: true},
      description: 'Main thumbnail image for the course card',
    }),
    defineField({
      name: 'level',
      type: 'number',
      group: 'details',
      title: 'Difficulty Level (1, 2, or 3)',
      validation: (rule) => rule.required().min(1).max(3),
    }),
    defineField({
      name: 'grades',
      type: 'string',
      group: 'details',
      title: 'Grade Range (e.g. Grade 3 - 6)',
    }),
    defineField({
      name: 'description',
      type: 'text',
      group: 'details',
      description: 'Brief overview (160 chars) for the card and initial summary.',
    }),
    defineField({
      name: 'body',
      type: 'array',
      group: 'details',
      title: 'Long-form Course Content',
      description: 'The main content for the course landing page (1500+ words recommended for SEO).',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'H4', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ],
        },
        { type: 'image' }
      ],
    }),
    defineField({
      name: 'features',
      type: 'array',
      group: 'details',
      of: [{type: 'string'}],
      title: 'Quick Features',
      description: 'Bullet points of what students will learn',
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      group: 'details',
      title: 'Course FAQs',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'question', type: 'string' },
            { name: 'answer', type: 'text' },
          ],
        },
      ],
    }),
    defineField({
      name: 'heroIcon',
      type: 'image',
      group: 'details',
      title: 'Hero Boy/Character Image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'heroBgColor',
      type: 'string',
      group: 'details',
      title: 'Hero Background Color (Tailwind class)',
      description: 'e.g. bg-[#FFBC36] or bg-[#0097B2]',
      initialValue: 'bg-[#FFBC36]',
    }),
    defineField({
      name: 'detailedFeatures',
      type: 'array',
      group: 'details',
      title: 'Detailed UI Feature Blocks',
      description: 'The two large color blocks with lists and images seen on the original pages.',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string', title: 'Feature Title' },
            { name: 'iconBg', type: 'string', title: 'Icon/Header Background Color (Tailwind class)' },
            { name: 'points', type: 'array', title: 'Feature Points', of: [{type: 'string'}] },
            { name: 'btnColor', type: 'string', title: 'Button Color (Tailwind class)' },
            { name: 'arrowColor', type: 'string', title: 'Arrow Background Color (Tailwind class)' },
            { name: 'image', type: 'image', title: 'Block Image', options: {hotspot: true} },
          ],
        },
      ],
    }),
    defineField({
      name: 'syllabus',
      type: 'file',
      group: 'details',
      title: 'Downloadable Syllabus (PDF)',
    }),

    defineField({
      name: 'salaryInsights',
      type: 'text',
      group: 'details',
      title: 'Salary & Career Insights',
      description: 'Explain the market value of this skill (e.g. For Data Science).',
    }),
    defineField({
      name: 'price',
      type: 'number',
      group: 'pricing',
      title: 'Monthly Fee (PKR/USD/INR)',
      initialValue: 3000,
    }),
    defineField({
      name: 'duration',
      type: 'string',
      group: 'pricing',
      title: 'Class Duration',
      initialValue: '1 Hour 15 Minutes',
    }),
    defineField({
      name: 'classesPerMonth',
      type: 'number',
      group: 'pricing',
      title: 'Classes per Month',
      initialValue: 12,
    }),
    defineField({
      name: 'mentorRatio',
      type: 'string',
      group: 'pricing',
      title: 'Mentor-Student Ratio',
      initialValue: '1:3',
    }),
  ],
})


