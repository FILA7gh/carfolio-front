import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CarForm } from './CarForm'

function mockFetch(status: number, body: unknown) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(JSON.stringify(body), { status }))
}

describe('CarForm', () => {
  it('отправляет нормализованный номер и показывает успех', async () => {
    const fetchMock = mockFetch(201, null)
    render(<CarForm />)

    await userEvent.type(screen.getByLabelText('Госномер'), '01 kg 123 abc')
    await userEvent.click(screen.getByRole('button', { name: 'Создать анкету' }))

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/car',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ license_plate_number: '01KG123ABC' }),
      }),
    )
    expect(await screen.findByText(/создана/)).toHaveTextContent('Анкета 01KG123ABC создана')
    expect(screen.getByLabelText('Госномер')).toHaveValue('')
  })

  it('показывает понятную ошибку, если номер уже есть', async () => {
    mockFetch(409, { detail: 'exists', error_code: 'car.already_exists' })
    render(<CarForm />)

    await userEvent.type(screen.getByLabelText('Госномер'), '01KG123ABC')
    await userEvent.click(screen.getByRole('button', { name: 'Создать анкету' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Анкета с таким номером уже есть')
  })

  it('не шлёт запрос с пустым номером', async () => {
    const fetchMock = mockFetch(201, null)
    render(<CarForm />)

    await userEvent.click(screen.getByRole('button', { name: 'Создать анкету' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Введите госномер')
  })

  it('сообщает, если сервер недоступен', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
    render(<CarForm />)

    await userEvent.type(screen.getByLabelText('Госномер'), '01KG123ABC')
    await userEvent.click(screen.getByRole('button', { name: 'Создать анкету' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Сервер недоступен')
  })
})
