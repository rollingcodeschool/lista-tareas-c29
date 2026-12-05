import ListaTareas from "./ListaTareas";

const FormularioTarea = () => {
  return (
    <section className='container'>
      <form>
        <div className="mb-3">
          <label htmlFor="tarea" className="form-label">
            Agregar Tarea
          </label>
          <input
            type="text"
            className="form-control"
            id="tarea"
            placeholder="Ej: nueva tarea"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Enviar
        </button>
      </form>
      <ListaTareas></ListaTareas>
    </section>
  );
};

export default FormularioTarea;
