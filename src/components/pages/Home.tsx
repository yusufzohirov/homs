import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { addData, deleteData, getData, getUsers, editData } from "../api/api";

const App = () => {
  const dispatch = useDispatch();
  const { data, users } = useSelector((state: RootState) => state.todo);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editUserId, setEditUserId] = useState("");

  useEffect(() => {
    dispatch(getData());
    dispatch(getUsers());
  }, [dispatch]);

 const handleSubmit = (e)=>{
  e.preventDefault()

  const formData = new FormData()
  formData.append('images', e.target.images.files[0])
  formData.append('name', e.target.name.value)
  formData.append('description', e.target.description.value)
  formData.append('userId', e.target.userId.value)
  dispatch(addData(formData))
}

  const handleEdit = (e) => {
    setEditId(e.id);
    setEditName(e.name );
    setEditDescription((e.description));
    setEditUserId(String((e.userId)));
  };

   const handleUpdate = (e) => {
  }

  return (
    <div>
      <h1>Users</h1>

    

      <form onSubmit={handleSubmit}>
        <input type="file" name="images" />
        <input type="text" name="name" placeholder="Name" />
        <input type="text" name="description" placeholder="Description" />

        <select name="userId" defaultValue="">
          <option value="" >
            Select user
          </option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        <button type="submit">Add</button>
      </form>



        {editId !== null && (
        <form onSubmit={handleUpdate}>
          <input type="file" name="images" />

          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Name"
          />

          <input
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description"
          />

          <select
            value={editUserId}
            onChange={(e) => setEditUserId(e.target.value)}
          >
            <option value="">Select user</option>
            {users.map((el) => (
              <option key={el.id} value={el.id}>
                {el.name}
              </option>
            ))}
          </select>

          <button type="submit">Save Edit</button>
          <button type="button" onClick={() => setEditId(null)}>
            Cancel
          </button>
        </form>
      )}

      {data.map((e) => (
        <div key={e.id}>
          <h2>{e.name}</h2>
          <button onClick={() => dispatch(deleteData(e.id) as any)}>
            Delete
          </button>
          <button onClick={() => handleEdit(e)}>Edit</button>
        </div>
      ))}
    </div>
  );
};

export default App;
