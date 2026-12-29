import {defineArrayMember, defineField, defineType} from 'sanity'
import {
  TERMS_CONTENT,
  TERMS_LAST_UPDATED,
  TERMS_TITLE,
} from './termsAndConditionsDefault'

// Singleton: the /terms-and-conditions/ page.
export default defineType({
  name: 'termsAndConditions',
  title: 'Terms & Conditions',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The large heading at the top of the page.',
      initialValue: TERMS_TITLE,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last updated',
      type: 'date',
      description: 'Change this whenever you change the terms.',
      options: {dateFormat: 'D MMMM YYYY'},
      initialValue: TERMS_LAST_UPDATED,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Section heading', value: 'h2'},
            {title: 'Sub-heading', value: 'h3'},
            {title: 'Small heading', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ],
          lists: [
            {title: 'Bullets', value: 'bullet'},
            {title: 'Numbers', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Address',
                    type: 'url',
                    validation: (r) =>
                      r.uri({allowRelative: true, scheme: ['http', 'https', 'mailto', 'tel']}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
      initialValue: TERMS_CONTENT,
      validation: (r) => r.required(),
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {prepare: () => ({title: 'Terms & Conditions'})},
})
