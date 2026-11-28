const TextAnswer = ({ questionId }) => {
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
      />
    </div>
  );
};

export default TextAnswer;
