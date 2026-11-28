const RegisterForm = () => (
  <form className="form" aria-label="Formulario de registro">
    <div className="field">
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" autoComplete="name" />
    </div>

    <div className="field">
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        autoComplete="email"
        aria-describedby="email-hint"
      />
      <small id="email-hint">
        Usa tu correo institucional.
      </small>
    </div>

    <div className="field">
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </div>

    <button type="submit">Comenzar encuesta</button>
  </form>
);

export default RegisterForm;
