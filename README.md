# Workout Tracker

Кросплатформний мобільний застосунок для планування та проведення силових тренувань на **React Native** і **TypeScript**. Застосунок дозволяє переглядати каталог вправ за групами м'язів, створювати власні тренувальні програми та проходити тренування в реальному часі з таймером відпочинку та локальним збереженням прогресу.

---

## Можливості

- **Каталог вправ:** 6 категорій груп м'язів (*Chest, Back, Legs, Shoulders, Arms, Core*) і 16 базових та ізолюючих вправ з анатомічними ілюстраціями й описом техніки виконання.
- **Керування програмами (CRUD):** створення, редагування та видалення власних тренувальних програм із налаштуванням кількості підходів, повторень і тривалості відпочинку для кожної вправи.
- **Активне тренування:**
    - покрокове відстеження підходів та автоматичний перехід між вправами;
    - таймер відпочинку з вібровідгуком після завершення та можливістю пропустити відпочинок;
    - збереження стану після згортання або перезапуску застосунку - активна сесія зберігається локально та доступна через банер **Resume Workout** на головному екрані;
    - пропуск вправ, дострокове завершення тренування та підсумковий екран статистики (**Summary**).
- **Світла та темна теми:** миттєве перемикання теми зі збереженням вибору користувача, побудоване на семантичних дизайн-токенах.

---

## Технологічний стек

- **React Native 0.87** + **TypeScript**
- **Zustand** - керування станом програм та активної тренувальної сесії
- **React Navigation (Native Stack)** - типізована навігація між екранами
- **AsyncStorage** - локальне збереження програм, активної сесії та вибраної теми
- **React Native Safe Area Context** - коректні відступи під системні панелі на Android та iOS

---

## Архітектура проєкту

Кодова база організована за шарами з чітким розділенням бізнес-логіки, доступу до даних та UI-компонентів:

```text
src/
├── app/                # Точка входу, провайдери та конфігурація навігації
│   ├── navigation/     # Маршрути, типи стека та RootNavigator
│   └── providers/      # AppProviders (SafeArea, Theme, NavigationContainer)
├── assets/             # Локальні зображення категорій і вправ
│   ├── categories/
│   └── exercises/
├── data/               # Шар даних: статичний каталог, AsyncStorage та репозиторії
│   ├── catalog/        # Перелік категорій і вправ
│   ├── repositories/   # catalogRepository, programsRepository, settingsRepository, workoutSessionRepository
│   └── storage/        # Обгортка над AsyncStorage і ключі збереження
├── domain/             # Доменні типи (Exercise, WorkoutProgram, WorkoutSession, ThemeMode)
├── features/           # Функціональні модулі (екрани, стори, сервіси)
│   ├── catalog/        # CategoryScreen, ExerciseDetailsScreen
│   ├── home/           # HomeScreen
│   ├── programs/       # ProgramScreen, ProgramEditScreen, programsStore
│   ├── settings/       # ThemeToggle
│   └── workout/        # WorkoutExerciseScreen, WorkoutFinishedScreen, workoutStore, workoutFeedback
└── shared/             # Спільні ресурси
    ├── assets/         # Мапінг статичних require для зображень (assets.ts)
    ├── theme/          # Токени, light/dark палітри та ThemeProvider
    └── ui/             # Базові UI-компоненти (Button, Card, Checkbox, Screen)
```

---

## Вимоги до середовища

Перед запуском переконайтеся, що встановлено:

- **Node.js** (рекомендується LTS v20+)
- **JDK 17** та **Android Studio** (із налаштованим Android SDK та емулятором) - для запуску на Android
- **Xcode** і **CocoaPods** (лише macOS) - для запуску на iOS

---

## Встановлення та запуск

1. **Клонуйте репозиторій і перейдіть у директорію проєкту:**
   ```bash
   git clone https://github.com/kwewk/workout-tracker
   cd workout_tracker
   ```

2. **Встановіть залежності:**
   ```bash
   npm install
   ```

3. **Запустіть Metro Bundler:**
   ```bash
   npx react-native start
   ```
   *(Якщо потрібно очистити кеш Metro: `npx react-native start --reset-cache`)*

4. **Зберіть і запустіть застосунок у новому вікні термінала:**

   **Android:**
   ```bash
   npx react-native run-android
   ```

---

## Перевірка коду

- **Перевірка типів TypeScript:**
  ```bash
  npx tsc --noEmit
  ```

- **Запуск лінтера (ESLint):**
  ```bash
  npm run lint
  ```