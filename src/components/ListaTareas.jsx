import ItemTarea from "./ItemTarea";

const ListaTareas = ({tareas, borrarTarea}) => {

  return (
    <ul className="list-group my-4">
      {
        tareas.map((tarea, indice)=><ItemTarea key={indice} tarea={tarea} borrarTarea={borrarTarea}></ItemTarea>)
      }
     
    </ul>
  );
};

export default ListaTareas;
