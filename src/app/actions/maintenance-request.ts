'use server'

import { z } from 'zod'
import { db } from '@/lib/db'
import { maintenanceRequests } from '@/lib/db/schema'
import type {
  RequestField,
  RequestFormState,
} from '@/lib/maintenance-request-types'

const requestFields: RequestField[] = [
  'requesterName',
  'requesterEmail',
  'propertyAddress',
  'unitNumber',
  'category',
  'urgency',
  'description',
]

const requestSchema = z.object({
  requesterName: z
    .string()
    .trim()
    .min(2, 'Enter your name.')
    .max(120, 'Name must be 120 characters or fewer.'),
  requesterEmail: z
    .string()
    .trim()
    .email('Enter a valid email address.')
    .max(254, 'Email must be 254 characters or fewer.'),
  propertyAddress: z
    .string()
    .trim()
    .min(3, 'Enter the property address.')
    .max(240, 'Address must be 240 characters or fewer.'),
  unitNumber: z
    .string()
    .trim()
    .min(1, 'Enter a unit number, or N/A if not applicable.')
    .max(80, 'Unit number must be 80 characters or fewer.'),
  category: z.enum(
    ['plumbing', 'electrical', 'hvac', 'appliance', 'general', 'other'],
    { error: 'Choose an issue type.' },
  ),
  urgency: z.enum(['emergency', 'soon', 'routine'], {
    error: 'Choose an urgency level.',
  }),
  description: z
    .string()
    .trim()
    .min(15, 'Add a little more detail (at least 15 characters).')
    .max(3_000, 'Description must be 3,000 characters or fewer.'),
})

export async function submitMaintenanceRequest(
  _previousState: RequestFormState,
  formData: FormData,
): Promise<RequestFormState> {
  const honeypot = formData.get('website')
  if (typeof honeypot === 'string' && honeypot.trim()) {
    return {
      status: 'success',
      message: 'Your request has been received. We will follow up by email.',
    }
  }

  const result = requestSchema.safeParse({
    requesterName: formData.get('requesterName'),
    requesterEmail: formData.get('requesterEmail'),
    propertyAddress: formData.get('propertyAddress'),
    unitNumber: formData.get('unitNumber'),
    category: formData.get('category'),
    urgency: formData.get('urgency'),
    description: formData.get('description'),
  })

  if (!result.success) {
    const fieldErrors: Partial<Record<RequestField, string>> = {}

    for (const issue of result.error.issues) {
      const field = issue.path[0]
      if (
        typeof field === 'string' &&
        requestFields.includes(field as RequestField) &&
        !fieldErrors[field as RequestField]
      ) {
        fieldErrors[field as RequestField] = issue.message
      }
    }

    return {
      status: 'error',
      message: 'Please check the highlighted fields and try again.',
      fieldErrors,
    }
  }

  try {
    await db.insert(maintenanceRequests).values(result.data)
    return {
      status: 'success',
      message: 'Your request has been sent. We will follow up at the email you provided.',
    }
  } catch {
    return {
      status: 'error',
      message: 'We could not submit your request right now. Please try again shortly.',
    }
  }
}
