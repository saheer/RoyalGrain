import {defineArrayMember, defineField, defineType} from 'sanity'
import {
  PRIVACY_POLICY_CONTENT,
  PRIVACY_POLICY_EFFECTIVE_DATE,
  PRIVACY_POLICY_TITLE,
} from './privacyPolicyDefault'

// Singleton: the /privacy-policy/ page.
export default defineType({
  name: 'privacyPolicy',
  title: 'Privacy Policy',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The large heading at the top of the page.',
      initialValue: PRIVACY_POLICY_TITLE,
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'effectiveDate',
      title: 'Effective date',
      type: 'date',
      description: 'Change this whenever you change the policy.',
      options: {dateFormat: 'D MMMM YYYY'},
      initialValue: PRIVACY_POLICY_EFFECTIVE_DATE,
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
      initialValue: PRIVACY_POLICY_CONTENT,
      validation: (r) => r.required(),
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seoFields'}),
  ],
  preview: {prepare: () => ({title: 'Privacy Policy'})},
})
