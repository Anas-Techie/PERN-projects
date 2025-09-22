import { useEffect, useState } from "react";

import FormModal from "./FormModal";

const API = "http://localhost:3001/api/v1/students/";

const HomePage = () => {
  const [isFormModalOpen, setFormModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [studentsData, setStudentsData] = useState([]);
  const [studentFormData, setStudentFormData] = useState({
    name: "",
    email: "",
    age: 0,
    dob: "",
  });

  const fetchData = async () => {
    const res = await fetch(API);
    const data = await res.json();

    setStudentsData(data);
    setStudentFormData(data[0]);
  };

  // INITIALIZE FATCHING
  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenFormModal = () => {
    setFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setFormModalOpen(false);
    setIsEditing(false);
  };

  //ADD RECORD
  const handleFormSubmit = async (data) => {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        age: data.age,
        dob: data.dob,
      }),
    });
    const resData = await res.json();
    console.log(resData);

    setStudentFormData({
      name: data.name,
      email: data.email,
      age: data.age,
      dob: data.dob,
    });
    setStudentsData((preValue) => [
      ...preValue,
      {
        name: data.name,
        email: data.email,
        age: data.age,
        dob: data.dob,
      },
    ]);

    handleCloseFormModal();
  };
  // REMOVE RECORD
  const handleDeleteButton = async (id) => {
    try {
      const res = await fetch(`${API}${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchData();
        //   setStudentsData((preValue) => {
        //     preValue.filter((student) => student.id !== id);
        //     console.log("student deleted successfully ");
        //   });
        // } else {
        //   console.log("Failed to delete student");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // EDIT RECORD
  const handleEditButton = async (id, data) => {
    setIsEditing(true);
    setFormModalOpen(true);
    studentFormData(data);
    console.log(studentFormData);

    const res = await fetch(`${API}${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        age: data.age,
        dob: data.dob,
      }),
    });
    const resData = res.json();
    console.log(resData);

    const studentToEdit = studentsData.find((student) => {
      student.id === id;
      console.log(studentToEdit);
    });

    if (studentToEdit) {
      setStudentsData({
        name: data.name,
        email: data.email,
        age: data.age,
        dob: data.dob,
      });
    }
  };

  return (
    <div>
      <div className="grid place-items-center">
        <div className="mt-6">
          <button
            onClick={handleOpenFormModal}
            className="bg-black text-white rounded p-1"
          >
            Add Student
          </button>
        </div>
        <div className=" w-full mt-12 border">
          <table className="border-collapse border  border-black w-full ">
            <thead className="border-collapse border  border-black">
              <tr className="">
                <th className="border  border-black">ID</th>
                <th className="border  border-black">Name</th>
                <th className="border  border-black">Email</th>
                <th className="border  border-black">Age</th>
                <th className="border  border-black">DOB</th>
                <th className="border  border-black">Action</th>
              </tr>
            </thead>
            <tbody>
              {studentsData &&
                studentsData.map((val, id) => {
                  return (
                    <tr key={val.id} className="">
                      <td className="border  border-black text-center">
                        {id + 1}
                      </td>
                      <td className="border  border-black text-center">
                        {val.name}
                      </td>
                      <td className="border  border-black text-center">
                        {val.email}
                      </td>
                      <td className="border  border-black text-center">
                        {val.age}
                      </td>
                      <td className="border  border-black text-center">
                        {val.dob}
                      </td>
                      <td className="border border-black  flex justify-evenly">
                        {/* EDIT BUTTON */}
                        <button
                          className="bg-green-700 text-white text-[12px]  rounded p-[2px] min-w-12"
                          onClick={() => {
                            handleEditButton(val.id, val);
                          }}
                        >
                          Edit
                        </button>
                        {isFormModalOpen && isEditing && (
                          <FormModal
                            isEdit={isEditing}
                            isOpen={isFormModalOpen}
                            onSubmit={handleEditButton}
                            onClose={handleCloseFormModal}
                            {...val}
                          />
                        )}
                        {/* DELETE BUTTON */}
                        <button
                          className="bg-red-700  text-white text-[12px]  rounded p-[2px] min-w-12"
                          onClick={() => {
                            handleDeleteButton(val.id);
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
        {isFormModalOpen && !isEditing && (
          <FormModal
            isOpen={isFormModalOpen}
            onSubmit={handleFormSubmit}
            onClose={handleCloseFormModal}
            isEdit={isEditing}
          />
        )}
      </div>
    </div>
  );
};

export default HomePage;
