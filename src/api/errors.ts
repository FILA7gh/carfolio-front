import { ApiError, NetworkError } from './client'

const MESSAGES: Record<string, string> = {
  'car.already_exists': 'Анкета с таким номером уже есть',
  'car.validation_error': 'Проверьте госномер — он заполнен некорректно',
}

export function errorMessage(error: unknown): string {
  if (error instanceof NetworkError) {
    return 'Сервер недоступен. Проверьте соединение и попробуйте ещё раз'
  }
  if (error instanceof ApiError && error.code in MESSAGES) {
    return MESSAGES[error.code]
  }
  return 'Не удалось сохранить анкету. Попробуйте ещё раз'
}
