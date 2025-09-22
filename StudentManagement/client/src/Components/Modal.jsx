/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { MdCancel } from "react-icons/md";

const Modal = ({ isOpen, onClose, hasCloseBtn = true, children }) => {

  const [isModelOpen, setModalOpen] = useState(false);
  const modalRef = useRef(null);

  const handleCloseModal = () => {
    if (onClose) {
      onClose();
    }
  };

  useEffect(() => {
    setModalOpen(isOpen);
  }, [isOpen]);

  useEffect(() => {
    const modalElement = modalRef.current;

    if (isModelOpen) {
      modalElement.showModal();
    } else {
      modalElement.close();
    }
  }, [isModelOpen]);

  return (
    <dialog
      ref={modalRef}
      className="max-w-80 p-8 rounded-lg relative shadow-md "
    >
      {hasCloseBtn && (
        <button
          onClick={handleCloseModal}
          className="absolute right-3 top-2 text-red-600"
        >
          {/* CANCEL BUTTON */}
          <MdCancel className="h-6 w-6" />
        </button>
      )}
      {children}
    </dialog>
  );
};

export default Modal;

