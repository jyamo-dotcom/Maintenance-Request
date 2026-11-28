'use client'

import { useActionState } from 'react'
import {
  Banner,
  Button,
  FormControl,
  Heading,
  Select,
  Stack,
  Text,
  TextInput,
  Textarea,
} from '@primer/react'
import { submitMaintenanceRequest } from '@/app/actions/maintenance-request'
import type {
  RequestField,
  RequestFormState,
} from '@/lib/maintenance-request-types'

const initialState: RequestFormState = { status: 'idle' }

export function MaintenanceRequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitMaintenanceRequest,
    initialState,
  )
  const errors = state.fieldErrors
  const errorFor = (field: RequestField) => errors?.[field]

  if (state.status === 'success') {
    return (
      <section className="request-card" aria-labelledby="success-title">
        <div className="request-card-body">
          <Stack direction="vertical" gap="normal">
            <Heading as="h2" variant="small" id="success-title">
              Request received
            </Heading>
            <Banner
              title="Request received"
              description={state.message}
              variant="success"
            />
            <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
              You can close this page. If you need to add details, submit a new
              request with the same contact email.
            </Text>
          </Stack>
        </div>
      </section>
    )
  }

  return (
    <section className="request-card" aria-labelledby="form-title">
      <div className="request-card-header">
        <Heading as="h2" variant="small" id="form-title">
          Request details
        </Heading>
        <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
          Fields marked required help us route your request.
        </Text>
      </div>

      <form action={formAction} noValidate>
        <input type="hidden" name="website" value="" />
        <div className="request-card-body">
          <Stack direction="vertical" gap="spacious">
            {state.status === 'error' && !errors && (
              <Banner
                title="We could not submit your request"
                description={state.message}
                variant="critical"
              />
            )}

            {state.status === 'error' && errors && (
              <Banner
                title="Check your request details"
                description={state.message}
                variant="warning"
              />
            )}

            <div className="request-fields">
              <FormControl required>
                <FormControl.Label>Your name</FormControl.Label>
                <TextInput
                  name="requesterName"
                  autoComplete="name"
                  data-lpignore="true"
                  placeholder="e.g. Alex Morgan"
                  maxLength={120}
                  block
                  validationStatus={errorFor('requesterName') ? 'error' : undefined}
                />
                {errorFor('requesterName') && (
                  <FormControl.Validation variant="error">
                    {errorFor('requesterName')}
                  </FormControl.Validation>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>Email address</FormControl.Label>
                <TextInput
                  name="requesterEmail"
                  type="email"
                  autoComplete="email"
                  data-lpignore="true"
                  placeholder="you@example.com"
                  maxLength={254}
                  block
                  validationStatus={errorFor('requesterEmail') ? 'error' : undefined}
                />
                {errorFor('requesterEmail') && (
                  <FormControl.Validation variant="error">
                    {errorFor('requesterEmail')}
                  </FormControl.Validation>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>Property address</FormControl.Label>
                <TextInput
                  name="propertyAddress"
                  autoComplete="street-address"
                  data-lpignore="true"
                  placeholder="Street address"
                  maxLength={240}
                  block
                  validationStatus={errorFor('propertyAddress') ? 'error' : undefined}
                />
                {errorFor('propertyAddress') && (
                  <FormControl.Validation variant="error">
                    {errorFor('propertyAddress')}
                  </FormControl.Validation>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>Unit or apartment</FormControl.Label>
                <TextInput
                  name="unitNumber"
                  data-lpignore="true"
                  placeholder="e.g. 4B or N/A"
                  maxLength={80}
                  block
                  validationStatus={errorFor('unitNumber') ? 'error' : undefined}
                />
                {errorFor('unitNumber') && (
                  <FormControl.Validation variant="error">
                    {errorFor('unitNumber')}
                  </FormControl.Validation>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>Issue type</FormControl.Label>
                <Select
                  name="category"
                  defaultValue=""
                  placeholder="Choose an issue type"
                  block
                  validationStatus={errorFor('category') ? 'error' : undefined}
                >
                  <Select.Option value="plumbing">Plumbing</Select.Option>
                  <Select.Option value="electrical">Electrical</Select.Option>
                  <Select.Option value="hvac">Heating or cooling</Select.Option>
                  <Select.Option value="appliance">Appliance</Select.Option>
                  <Select.Option value="general">General repair</Select.Option>
                  <Select.Option value="other">Something else</Select.Option>
                </Select>
                {errorFor('category') && (
                  <FormControl.Validation variant="error">
                    {errorFor('category')}
                  </FormControl.Validation>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>How soon is help needed?</FormControl.Label>
                <Select
                  name="urgency"
                  defaultValue=""
                  placeholder="Choose urgency"
                  block
                  validationStatus={errorFor('urgency') ? 'error' : undefined}
                >
                  <Select.Option value="emergency">Urgent — safety or active damage</Select.Option>
                  <Select.Option value="soon">Soon — essential service affected</Select.Option>
                  <Select.Option value="routine">Routine — general repair</Select.Option>
                </Select>
                {errorFor('urgency') ? (
                  <FormControl.Validation variant="error">
                    {errorFor('urgency')}
                  </FormControl.Validation>
                ) : (
                  <FormControl.Caption>
                    For immediate danger, contact your property manager directly.
                  </FormControl.Caption>
                )}
              </FormControl>

              <FormControl required>
                <FormControl.Label>Describe the issue</FormControl.Label>
                <Textarea
                  name="description"
                  data-lpignore="true"
                  placeholder="What happened, where is it, and when did you first notice it?"
                  rows={5}
                  maxLength={3000}
                  block
                  resize="vertical"
                  validationStatus={errorFor('description') ? 'error' : undefined}
                />
                {errorFor('description') ? (
                  <FormControl.Validation variant="error">
                    {errorFor('description')}
                  </FormControl.Validation>
                ) : (
                  <FormControl.Caption>
                    Please avoid sharing door codes or other sensitive access details.
                  </FormControl.Caption>
                )}
              </FormControl>

            </div>

            <div className="request-form-footer">
              <Text size="small" className="privacy-note">
                Your contact details are used only to respond to this request.
              </Text>
              <Button
                type="submit"
                variant="primary"
                size="large"
                loading={isPending}
              >
                Send request
              </Button>
            </div>
          </Stack>
        </div>
      </form>
    </section>
  )
}
