const TextAnswer = ({ questionId, value, onAnswer }) => {
  const inputId = `question-${questionId}-text`;

  return (
    <div className="field">
      <label htmlFor={inputId} className="sr-only">
        Tu respuesta
      </label>
      <textarea
        id={inputId}
        name={`question-${questionId}`}
        rows={4}
        placeholder="Escribe tu respuesta"
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;
