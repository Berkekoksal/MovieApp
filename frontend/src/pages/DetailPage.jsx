import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import Error from "../components/Error.jsx";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import api from "../utils/api.js";
import ListField from "../components/ListField.jsx";
import DeleteButton from "../components/DeleteButton.jsx";
const DetailPage = () => {
  const { id } = useParams();
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["movies", id],
    queryFn: () => {
      return api.get(`/api/movies/${id}`).then((res) => res.data);
    },
  });

  if (isLoading) return <Loader />;
  if (error) return <Error info={error} refetch={refetch} />;
  return (
    <div className="p-10">
      <div className="flex justify-end">
        <DeleteButton id={data.id} />
      </div>
      <div className="flex gap-24">
        <div>
          <img
            src={`https://picsum.photos/seed/${data.id}/200/300`}
            alt="poster"
            className="rounded-lg border border-gray-800"
          />
        </div>
        <div>
          {/* Başlık */}
          <h1 className="text-3xl font-semibold mb-5">{data.title}</h1>
          {/* Rating */}

          <div className="grid gap-8 md:grid-cols-2">
            {/* Rating */}
            <Field
              label="İzleyici Puanı"
              value={Number(data.rating).toFixed(1)}
            />
            {/* Dil */}
            <Field label="Dil" value={data.language} />
            {/* Süre */}
            <Field label="Süre" value={data.duration} />
            {/* Yapımcı */}
            <Field label="Yapımcı" value={data.director} />
            {/* Yıl */}
            <Field label="Yıl" value={data.year} />
          </div>
        </div>
      </div>
      {/* Yıl */}
      <div className="mt-10">
        <Field label="Açıklama" value={data.description} />
      </div>
      {/* Ekip */}
      <ListField label="Ekip" arr={data.cast} />
      <div className="flex gap-5 mt-10 text-3xl justify-center">
        <FaInstagram className="hover:text-blue-500 cursor-pointer" />
        <FaTwitter className="hover:text-blue-500 cursor-pointer" />
        <FaFacebook className="hover:text-blue-500 cursor-pointer" />
      </div>
    </div>
  );
};
export default DetailPage;

const Field = ({ label, value }) => {
  return (
    <p className="flex items-center gap-2 mt-4">
      <span className="font-semibold me-3">{label}:</span>
      <span className="p-2 rounded-full text-white bg-gray-200 font-semibold">
        {value}
      </span>
    </p>
  );
};
