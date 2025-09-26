import type { CollectionConfig } from 'payload'
import config from '@payload-config'
import { getPayload } from 'payload'
import { revalidatePath } from 'next/cache'
import { routes } from '@/utils/routes'

export const Category: CollectionConfig = {
  slug: 'categories',
  admin: {
    useAsTitle: 'name',
    group: {
      en: 'Products',
      de: 'Produkte',
    },
  },
  labels: {
    singular: 'Kategorie',
    plural: 'Kategorien',
  },
  access: {
    read: () => true,
  },
  upload: false,
  fields: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      label: 'Untertitel',
      type: 'text',
    },
    {
      name: 'description',
      label: 'Beschreibung',
      type: 'text',
    },
    {
      name: 'images',
      label: 'Bilder',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'subCategories',
      type: 'relationship',
      relationTo: 'categories',
      hasMany: true,
      label: 'Subkategorien',
    },
    {
      name: 'parentCategory',
      type: 'join',
      collection: 'categories',
      on: 'subCategories',
      label: 'Überkategorie',
    },
    {
      name: 'products',
      type: 'join',
      collection: 'products',
      on: 'category',
      label: 'Produkte',
    },
  ],
}

export const Product: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    group: {
      en: 'Products',
      de: 'Produkte',
    },
  },
  labels: {
    singular: 'Produkt',
    plural: 'Produkte',
  },
  access: {
    read: () => true,
  },
  upload: false,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'price',
      type: 'number',
      min: 0,
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
    },
  ],
}
