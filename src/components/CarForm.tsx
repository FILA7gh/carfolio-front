import { useState, type FormEvent } from 'react'
import { createCar } from '../api/cars'
import { errorMessage } from '../api/errors'
import { PlateInput } from './PlateInput'

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; plate: string }
  | { kind: 'error'; message: string }

const PLATE_MAX_LENGTH = 50

export function CarForm() {
  const [plate, setPlate] = useState('')
  const [status, setStatus] = useState<Status>({ kind: 'idle' })

  const submitting = status.kind === 'submitting'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!plate) {
      setStatus({ kind: 'error', message: 'Введите госномер' })
      return
    }

    setStatus({ kind: 'submitting' })
    try {
      await createCar({ license_plate_number: plate })
      setStatus({ kind: 'success', plate })
      setPlate('')
    } catch (error) {
      setStatus({ kind: 'error', message: errorMessage(error) })
    }
  }

  function handlePlateChange(value: string) {
    setPlate(value)
    if (status.kind === 'error' || status.kind === 'success') {
      setStatus({ kind: 'idle' })
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="plate" className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
          Госномер
        </label>
        <PlateInput
          id="plate"
          name="license_plate_number"
          placeholder="01KG123ABC"
          maxLength={PLATE_MAX_LENGTH}
          value={plate}
          onChange={handlePlateChange}
          invalid={status.kind === 'error'}
          aria-describedby="plate-status"
          disabled={submitting}
        />
        <div id="plate-status" aria-live="polite" className="min-h-5 text-sm">
          {status.kind === 'error' && (
            <p role="alert" className="text-red-600 dark:text-red-400">
              {status.message}
            </p>
          )}
          {status.kind === 'success' && (
            <p className="text-emerald-600 dark:text-emerald-400">
              Анкета <span className="font-plate font-semibold">{status.plate}</span> создана
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 font-medium text-white transition hover:bg-zinc-700 focus-visible:ring-4 focus-visible:ring-zinc-900/20 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
      >
        {submitting && (
          <span
            aria-hidden
            className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        {submitting ? 'Сохраняем…' : 'Создать анкету'}
      </button>
    </form>
  )
}
