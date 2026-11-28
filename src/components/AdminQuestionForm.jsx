const AdminQuestionForm = () => (
  <form
    className="form"
    aria-label="Formulario para agregar una pregunta"
    onSubmit={(event) => event.preventDefault()}
  >
    <div className="field">
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input id="admin-text" name="text" type="text" />
    </div>

    <div className="field">
      <label htmlFor="admin-type">Tipo</label>
      <select id="admin-type" name="type" defaultValue="single">
        <option value="single">Opción única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>

    <div className="field">
      <label htmlFor="admin-options">Opciones</label>
      <textarea
        id="admin-options"
        name="options"
        rows={4}
        aria-describedby="admin-options-help"
      />
      <small id="admin-options-help">Escribe una opción por línea.</small>
    </div>

    <div className="choice">
      <input id="admin-required" name="required" type="checkbox" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
