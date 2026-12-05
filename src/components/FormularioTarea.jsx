import { useState } from "react";
import ListaTareas from "./ListaTareas";

const FormularioTarea = () => {
const [tarea, setTarea] = useState('')
const [tareas, setTareas] = useState([])

const handleSubmit = (e)=>{
    e.preventDefault()
}

  return (
    <section className='container'>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="tarea" className="form-label">
            Agregar Tarea
          </label>
          <input
            type="text"
            className="form-control"
            id="tarea"
            placeholder="Ej: nueva tarea"
            onChange={(e)=> setTarea(e.target.value)}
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
