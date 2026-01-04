import React from "react";
import { useSearchParams } from "react-router-dom";

const Hero = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const handleSearch = (e) => {
    //* Form Gönderilince
    e.preventDefault();
    //* aratılan kelimeye erişeceğiz.
    const text = e.target[0].value;
    console.log(text);

    //* URL'e parametre olarak formdan alınan text'i eklyeceğiz.
    setSearchParams({ query: text });
  };
  return (
    <div className="px-10 py-20 lg:px-20 bg-gray-400 text-white bg-[linear-gradient(#00000071,#00000071),url('wick.jpg')] bg-center bg-cover">
      <h1 className="text-4xlmd:text-5xl">Hoşgeldiniz</h1>
      <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
        Milyonlarca Film, Dizi ve Aktörleri Keşfedin
      </h1>
      <div>
        <form
          onSubmit={handleSearch}
          className="mt-5 flex rounded-lg overflow-hidden"
        >
          <input
            defaultValue={searchParams.get("query") || ""}
            type="text"
            className="w-full py-2 px-4 text-black placeholder:text-gray-500 rounded-l-xl"
            placeholder="Film, Dizi veya Aktör Arayın ..."
          />
          <button
            type="submit"
            className="bg-blue-500 px-5 font-semibold hover:bg-blue-700 transition rounded-r-xl"
          >
            Ara
          </button>
        </form>
      </div>
    </div>
  );
};

export default Hero;
