/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import Modal from "./Modal";

const initialFormModalData = {
  name: "",
  email: "",
  age: 0,
  dob: "",
};

const FormModal = ({ onSubmit, isOpen, onClose, isEdit, ...val }) => {
  const [formState, setFormState] = useState(initialFormModalData);
  // const focusInputRef = useRef(null);
  const [editVal, setEditVal] = useState(val);

  // useEffect(() => {
  //   if (isOpen && focusInputRef.current) {

  //     setTimeout(() => {
  //       focusInputRef.current.focus();
  //     }, 0);
  //   }
  // }, [isOpen]);

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setFormState((prevFormData) => ({
      ...prevFormData,
      [id]: value,
    }));
  };
  

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formState);
  };

  return (
    <Modal hasCloseBtn={true} isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="mt-4">
          <label htmlFor="name" className="font-bold ">
            Name :
          </label>
          <input
            type="text"
            // ref={focusInputRef}
            id="name"
            value={isEdit ? editVal.name : formState.name}
            onChange={handleInputChange}
            className="w-full border"
          />
          <label htmlFor="email" className="font-bold">
            Email :
          </label>
          <input
            type="email"
            // ref={focusInputRef}
            id="email"
            value={isEdit ? editVal.email : formState.email}
            onChange={handleInputChange}
            className="w-full border"
          />
          <label htmlFor="age" className="w-full font-bold">
            Age :
          </label>
          <input
            type="number"
            // ref={focusInputRef}
            id="age"
            value={isEdit ? editVal.age : formState.age}
            onChange={handleInputChange}
            className="w-full border"
          />
          <label htmlFor="dob" className="w-full font-bold">
            DOB :
          </label>
          <input
            type="date"
            // ref={focusInputRef}
            id="dob"
            value={isEdit ? Date(editVal.dob) : formState.dob}
            onChange={handleInputChange}
            className="w-full border"
          />
        </div>
        <div className="mt-2">
          <button
            className={`${
              isEdit ? "bg-green-700" : "bg-black"
            } text-white rounded-md p-[4px] text-[12px]`}
          >
            {isEdit ? "UPDATE" : "SUBMIT"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default FormModal;
