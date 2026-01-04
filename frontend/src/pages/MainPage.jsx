import Hero from "../components/Hero";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import api from "../utils/api";
import MovieCard from "../components/MovieCard";
import Error from "../components/Error";
import Loader from "../components/Loader";

const MainPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const options = {
    params: { query },
  };

  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ["movies", options],
    queryFn: () => api.get("/api/movies", options).then((res) => res.data),
  });

  return (
    <div>
      <Hero />
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Error info={error} refetch={refetch} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5 md:px-10 mt-10">
          {data.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MainPage;
