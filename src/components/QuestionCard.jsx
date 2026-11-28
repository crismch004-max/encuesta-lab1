// Función pura: mismo (number, total) -> mismo texto, sin efectos secundarios.
const formatProgress = (number, total) => `Pregunta ${number} de ${total}`;

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `question-${question.id}-progress`;

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend>
        {question.text}
        {question.required ? ' *' : ''}
      </legend>
      <p id={progressId} className="progress">
        {formatProgress(number, total)}
      </p>
      {children}
    </fieldset>
  );
};

export default QuestionCard;
