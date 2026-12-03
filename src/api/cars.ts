import { request } from './client'

export type CreateCarPayload = {
  license_plate_number: string
}

export function createCar(payload: CreateCarPayload): Promise<null> {
  return request<null>('/api/car', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
