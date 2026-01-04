import React from "react";
import InputField from "../components/InputField";
import { inputs } from "../utils/constants";
import api from "../utils/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    //* Form inputlardaki verilerini alacağız. (Nesne şeklinde)
    const formData = new FormData(e.target);
    const movieData = Object.fromEntries(formData.entries());
    //* Kategorileri diziye çevireceğiz.
    movieData.genre = movieData.genre.split(",");
    //* Ekibi (cast) diziye çevireceğiz.
    movieData.cast = movieData.cast.split(",");
    //* api'a film oluşturmak için istek atacağız.
    api
      .post("/api/movies", movieData)
      .then((res) => {
        console.log("başarılı");
        //* Bildirim Gönderdik.
        toast.success("Film Listeye Eklendi");
        //* Detay sayfasına yönlendirdik.
        navigate(`/movie/${res.data.id}`);
      })
      .catch((err) => {
        console.log(err);
        toast.error("Üzgünüz Film Eklenemedi");
      });
  };

  return (
    <div className="bg-yellow-600 flex-1 grid place-items-center px-5 py-8">
      <div className="bg-white p-10 rounded shadow-lg max-w-[1440px]">
        <h1 className="text-3xl font-semibold mb-5">Yeni Film Oluştur</h1>
        <form
          onSubmit={handleSubmit}
          className="gap-8 grid grid-cols-1 md:grid-cols-2 "
        >
          {inputs.map((props) => (
            /* {...props} => InputField'in props'ları ile eşleşir. */
            <InputField key={props.name} {...props} />
          ))}

          <button className="shadow border py-2 px-4 rounded-lg hover:shadow-lg hover:bg-gray-200 transition">
            Oluştur
          </button>
        </form>
        <div className="md:mt-10">
          <img
            src="/movie-bg.jpg"
            alt="create-movie-bg"
            className="rounded-full max-h-[300px] mt-4 m-auto"
          />
        </div>
      </div>
    </div>
  );
};
export default CreatePage;
