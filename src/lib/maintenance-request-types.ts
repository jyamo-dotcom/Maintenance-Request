export type RequestField =
  | 'requesterName'
  | 'requesterEmail'
  | 'propertyAddress'
  | 'unitNumber'
  | 'category'
  | 'urgency'
  | 'description'

export type RequestFormState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<RequestField, string>>
}
