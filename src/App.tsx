import { CarForm } from './components/CarForm'

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center gap-2.5 px-6 py-6">
        <img src="/favicon.svg" alt="" className="size-7" />
        <span className="text-lg font-semibold tracking-tight">carfolio</span>
      </header>

      <main className="flex flex-1 items-start justify-center px-4 pt-10 pb-16 sm:pt-20">
        <section className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h1 className="text-2xl font-semibold tracking-tight">Новая анкета</h1>
          <p className="mt-1.5 mb-8 text-zinc-500 dark:text-zinc-400">
            Добавьте автомобиль по госномеру
          </p>
          <CarForm />
        </section>
      </main>

      <footer className="pb-8 text-center text-xs text-zinc-400 dark:text-zinc-600">
        carfolio · анкеты автомобилей
      </footer>
    </div>
  )
}
