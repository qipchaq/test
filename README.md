# Оформление займа

SPA из трёх последовательных форм с финальным окном подтверждения.

## Запуск

```bash
npm install
npm run dev      # dev-сервер Vite, http://localhost:5173
npm run build    # production-сборка в dist/
npm run preview  # локальный просмотр production-сборки
```

Требуется Node.js 20.19+ или 22.12+ (минимум Vite 8).

## Стек

- **Vite + React 19 + TypeScript + React Router 7** — основа. (Установлены актуальные мажорные версии — оба пакета остаются обратно совместимыми с шаблоном `BrowserRouter` + `<Routes>`/`<Route>`, который и используется здесь.)
- **Zustand (с persist + sessionStorage)** — состояние формы между шагами; переживает обновление страницы в рамках сессии. Легче Redux и проще ручной обвязки Context+useReducer для трёх форм.
- **TanStack Query** — серверное состояние: кеширование `GET /products/category-list` (`staleTime: Infinity`, переиспользование результата API в течение сессии) и `useMutation` для `POST /products/add` (готовые состояния `isPending`/`error`).
- **React Hook Form + Zod** — валидация на schema; типы выводятся из схемы (`z.infer`), один источник правды.
- **react-bootstrap** — UI-компоненты (Bootstrap); готовые `Modal`, `Form.Range`, `Form.Select` сокращают код.
- **react-imask** — маска телефона `0XXX XXX XXX`; корректно обрабатывает вставку и позицию курсора.

## Архитектурные решения

- **Контейнерные хуки на каждую страницу.** Логика (стор, RHF, навигация, серверные хуки) живёт в `useStepN.ts`. Файл `StepN.tsx` — только JSX. Облегчает чтение и тестируемость.
- **Разделение клиентского и серверного состояния.** Клиентское (форма) — Zustand. Серверное (API) — TanStack Query. У них разная семантика инвалидации.
- **StepGuard.** Прямой переход на `/step/2` или `/step/3` без заполнения предыдущих шагов перенаправляет на ближайший незаполненный шаг.
- **Локальная обработка ошибок.** Без глобального тостера: алерты показываются там, где произошла ошибка (загрузка категорий, отправка заявки).

## Структура

```
src/
├── api/dummyjson.ts          — обёртки fetch
├── hooks/                    — useCategories, useSubmitLoan (TanStack Query)
├── store/wizard.ts           — Zustand-стор + persist
├── schemas/                  — zod-схемы и типы для каждой формы
├── pages/
│   ├── Step1Personal/        — useStep1.ts + Step1Personal.tsx
│   ├── Step2AddressWork/     — useStep2.ts + Step2AddressWork.tsx
│   └── Step3Loan/            — useStep3.ts + Step3Loan.tsx
└── components/               — WizardLayout, StepNav, PhoneInput, SuccessModal, StepGuard
```

## Время на выполнение

~7 часов
