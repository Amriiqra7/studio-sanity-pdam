import { defineField, defineType } from 'sanity'

export const configType = defineType({
  name: 'config',
  title: 'Config',
  type: 'document',
  fields: [
    defineField({
      name: 'visi',
      title: 'Visi',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'misi',
      title: 'Misi',
      type: 'array',
      of: [{ type: 'block' }],
      validation: (rule) => rule.required(),
    }),
  ],
})
