import { defineField, defineType } from 'sanity'

export const mitraType = defineType({
  name: 'mitra',
  title: 'Mitra',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      media: 'image',
    },
    prepare({ media }) {
      return {
        title: 'Mitra',
        media,
      }
    },
  },
})
