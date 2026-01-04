import React from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
const DeleteButton = ({ id }) => {
  const navigate = useNavigate();
  const handleDelete = () => {
    api
      .delete(`/api/movies/${id}`)
      .then((res) => {
        navigate("/");
        toast.warning("Film başarıyla silindi");
      })
      .catch((err) => {
        console.log(err);
        toast.error("Film silinemedi");
      });
  };
  return (
    <div>
      {" "}
      <button
        onClick={handleDelete}
        className="bg-red-600 text-white p-2 rounded-md hover:bg-red-400"
      >
        <FaTrash />
      </button>
    </div>
  );
};

export default DeleteButton;
