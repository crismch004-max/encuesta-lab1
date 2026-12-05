# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta (registro, preguntas y administración) con React + Vite, usando componentes, props y `children`.

Laboratorio 2: al responder, las respuestas se guardan con `useState` en `App` y el encabezado muestra «Respondiste N de 3 preguntas». El botón «Borrar mis respuestas» las reinicia. Los formularios de registro y administración todavía no guardan nada.

## Cómo ejecutar

```bash
npm install
npm run dev      # abre http://localhost:5173
npm run lint     # revisión con oxlint
npm run build    # compilación de producción
```

Requiere Node 22 LTS.

## Estructura

```
src/
├─ App.jsx                      # compone las 3 pantallas, cada una en un Panel
├─ data/questions.js            # preguntas de prueba (llegan por props)
└─ components/
   ├─ Header.jsx · Footer.jsx
   ├─ Panel.jsx                 # section + h2 con useId, contenido por children
   ├─ RegisterForm.jsx
   ├─ QuestionCard.jsx          # fieldset + legend + formatProgress (función pura)
   ├─ ChoiceOption.jsx          # radio
   ├─ TextAnswer.jsx            # textarea
   └─ AdminQuestionForm.jsx
```

## Estado y eventos

- `answers` vive solo en `App` como `{ idDePregunta: valor }`; se reemplaza con spread, nunca se muta.
- Baja por props (`checked`, `value`) y sube con `onAnswer(questionId, value)`.
- El progreso es un dato derivado: se calcula de `answers` en cada render.
- `Panel` recibe solo `title` y `children`, y genera su id con `useId`.

## Accesibilidad

- `header`, `main`, `section` (con `aria-labelledby`) y `footer`.
- Cada campo con `label` + `htmlFor` e `id` únicos.
- Cada pregunta en `fieldset` con `legend`; el progreso se asocia con `aria-describedby`.
- Ayuda del correo y de las opciones del administrador con `aria-describedby`.

## Uso de IA

Declaración: se usó Claude (Anthropic) como asistente para generar y revisar el código de este laboratorio. El estudiante revisó, probó y es responsable del resultado final.
