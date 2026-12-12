import { useState } from "react";
import ListaTareas from "./ListaTareas";
import { useEffect } from "react";

const FormularioTarea = () => {
const [tarea, setTarea] = useState('')
//leer localstorage
const tareasLocalStorage = JSON.parse(localStorage.getItem('tareasKey')) || []
console.log(JSON.parse(localStorage.getItem('tareasKey')) )
const [tareas, setTareas] = useState(tareasLocalStorage)

useEffect (()=>{
    console.log('desde el ciclo de vida')
    //guardar en el localstorage
    localStorage.setItem('tareasKey', JSON.stringify(tareas))
},[tareas])

const handleSubmit = (e)=>{
    e.preventDefault()
    //agregar validaciones
    if(tarea.length > 100){
        return alert('Ingresaste un texto demasiado largo')
    }
    if(tarea.trim().length === 0){
         return alert('Debes ingresar algún caracter')
    }
    const regExp = /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ ]+$/;
    if (!regExp.test(tarea.trim())) {
        return alert('No puedes agregar caracteres especiales, solo letras y números')
    }
    //buscar tarea
    const tareaBuscada = tareas.find((item)=> item.toLowerCase() === tarea.toLowerCase().trim())
   //si existe una tarea buscada
    if(tareaBuscada){
        return alert('Ya existe una tarea con ese nombre')
    }
    setTareas([...tareas,tarea])
    //limpiar el formulario
    setTarea('')
}

const borrarTarea = (nombreTarea)=>{
const tareasFiltradas = tareas.filter((item)=>item !== nombreTarea)
//actualizar state tareas
setTareas(tareasFiltradas)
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
            value={tarea}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Enviar
        </button>
      </form>
      <ListaTareas tareas={tareas} borrarTarea={borrarTarea}></ListaTareas>
    </section>
  );
};

export default FormularioTarea;
