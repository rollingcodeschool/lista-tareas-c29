import ItemTarea from "./ItemTarea";

const ListaTareas = ({tareas}) => {

  return (
    <ul className="list-group my-4">
      {
        tareas.map((tarea, indice)=><ItemTarea key={indice} tarea={tarea}></ItemTarea>)
      }
     
    </ul>
  );
};

export default ListaTareas;
