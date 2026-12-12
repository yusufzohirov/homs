import { useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { useAtom } from "jotai";

import { useCount } from "./Zustand";
import { Data, addUser, deleteUser, editUser } from "./Jotai";
import { store, type RootState } from "./Store";
import { addRedux, deleteRedux, editRedux } from "./Redux";
import { Button } from "@/components/ui/button";

const CombinedPage = () => {
  const count = useCount((state) => state.count);
  const addData = useCount((state) => state.addData);
  const deletedData = useCount((state) => state.deletedData);
  const editData = useCount((state) => state.editData);

  const [datas] = useAtom(Data);
  const [, addExtra] = useAtom(addUser);
  const [, deleteExtra] = useAtom(deleteUser);
  const [, editExtra] = useAtom(editUser);

  const reduxData = useSelector((store: RootState) => store.users.data);
  const dispatch = useDispatch();

  const [openAddModal, setOpenAddModal] = useState(false);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [idx, setIdx] = useState(0);

  const [nameinp, setnameinp] = useState("");
  const [ageinp, setageinp] = useState("");
  const [emailinp, setemailinp] = useState("");
  const [phoneinp, setphoneinp] = useState("");
  const [cityinp, setcityinp] = useState("");
  const [statusinp, setstatusinp] = useState("Active");
  const [jobinp, setjobinp] = useState("");

  const [search, setSearch] = useState("");

  const alldata = count.map((el) => {
    const all2 = datas.find((e) => e.id === el.id);
    const all3 = reduxData.find((e) => e.id === el.id);
    return { ...el, ...all2, ...all3 };
  });

  const handleAdd = (e: any) => {
    e.preventDefault();

    const id = Date.now();

    const newUser = {
      id: id,
      name: e.target.name.value,
      age: Number(e.target.age.value),
    
    };

    const newExtra = {
      id: id,
      phone: e.target.phone.value,
      city: e.target.city.value,
    };

    const newRedux = {
      id: id,
      status: e.target.status.value,
      email:e.target.email.value
    };

    addData(newUser);
    addExtra(newExtra);
    dispatch(addRedux(newRedux));
    setOpenAddModal(false);
   
  };

  const handleEdit = (user: any) => {
    setIdx(user.id);
    setnameinp(user.name);
    setageinp(String(user.age));
    setemailinp(user.email);
    setphoneinp(user.phone);
    setcityinp(user.city);
    setstatusinp(user.status);
    setjobinp(user.job)
    setOpenEditModal(true);
  };

  const handleSave = (e: any) => {
    e.preventDefault();

    const newUser = {
      id: idx,
      name: e.target.name.value,
      age: Number(e.target.age.value),
    };

    const newExtra = {
      id: idx,
      phone: e.target.phone.value,
      city: e.target.city.value,
    };

    const newRedux = {
      id: idx,
      status: e.target.status.value,
      email:e.target.email.value
    };

    editData(newUser);
    editExtra(newExtra);
    dispatch(editRedux(newRedux));

    setOpenEditModal(false);
  };

  const handleDelete = (id: number) => {
    deletedData(id);
    deleteExtra(id);
    dispatch(deleteRedux(id));
  };

  return (
    <div>
      <div>
        <Button onClick={() => setOpenAddModal(true)}>new</Button>

        <input
          placeholder="Search....."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

       
      </div>
      <div className="">
        <table className="w-full border ">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Phone</th>
              <th>City</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {alldata
              .filter((e) =>
                e.name.toLowerCase().includes(search.toLowerCase()),
              ) 
              .map((e) => (
                <tr key={e.id}>
                  <td>{e.name}</td>
                  <td>{e.age}</td>
                  <td>{e.email}</td>
                  <td>{e.phone}</td>
                  <td>{e.city}</td>
                  <td>{e.status}</td>
                  
                 
                  <td>
                    <div className="flex gap-2">
                      <Button onClick={() => handleEdit(e)}>edit</Button>
                      <Button onClick={() => handleDelete(e.id)}>delete</Button>
                      <></>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {openAddModal && (
        <div>
          <form
            onSubmit={handleAdd}
            className="grid w-full max-w-md gap-3 rounded bg-white p-6"
          >
            <h2>Add User</h2>
            <input name="name" placeholder="Name"  />
            <input name="age" type="number" placeholder="Age"  />
            <input name="email" type="email" placeholder="Email"  />
            <input name="phone" placeholder="Phone"  />
            <input name="city" placeholder="City"  />

            <select name="status">
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <input name="gob" placeholder="" />

            <div className="flex gap-2">
              <Button type="submit">add</Button>
              <Button onClick={() => setOpenAddModal(false)}>cancel</Button>
            </div>
          </form>
        </div>
      )}

      {openEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleSave}
            className="grid w-full max-w-md gap-3 rounded bg-white p-6"
          >
            <h2>Edit User</h2>
            <input name="name" defaultValue={nameinp}  />
            <input name="age" type="number" defaultValue={ageinp}  />
            <input name="email" type="email" defaultValue={emailinp}  />
            <input name="phone" defaultValue={phoneinp}  />
            <input name="city" defaultValue={cityinp}  />

            <select name="status" defaultValue={statusinp}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

           

            <div className="flex gap-2">
              <Button type="submit">Save</Button>     
              <Button onClick={()=>setOpenAddModal(false)}>Cansel</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};



const Combined = () => {
  return (
    <Provider store={store}>
      <CombinedPage />
    </Provider>
  );
};

export default Combined;
