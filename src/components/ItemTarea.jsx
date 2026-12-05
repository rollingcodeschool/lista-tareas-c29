import { LuTrash2 } from "react-icons/lu";

const ItemTarea = ({tarea}) => {
  return <li className="list-group-item d-flex justify-content-between align-items-center">{tarea}
  <button className="btn btn-danger"><LuTrash2 /></button>
  </li>;
};

export default ItemTarea;
