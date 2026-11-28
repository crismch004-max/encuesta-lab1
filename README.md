# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta (registro, preguntas y administración) con React + Vite, usando componentes, props y `children`. Aún no tiene estado: los formularios no guardan nada.

## Cómo ejecutar

```bash
npm install
npm run dev      # abre http://localhost:5173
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
   ├─ Panel.jsx                 # section + h2, contenido por children
   ├─ RegisterForm.jsx
   ├─ QuestionCard.jsx          # fieldset + legend + formatProgress (función pura)
   ├─ ChoiceOption.jsx          # radio
   ├─ TextAnswer.jsx            # textarea
   └─ AdminQuestionForm.jsx
```

## Accesibilidad

- `header`, `main`, `section` (con `aria-labelledby`) y `footer`.
- Cada campo con `label` + `htmlFor` e `id` únicos.
- Cada pregunta en `fieldset` con `legend`; el progreso se asocia con `aria-describedby`.
- Ayuda del correo y de las opciones del administrador con `aria-describedby`.

## Uso de IA

Declaración: se usó Claude (Anthropic) como asistente para generar y revisar el código de este laboratorio. Se revisó y,probó el resultado final.
