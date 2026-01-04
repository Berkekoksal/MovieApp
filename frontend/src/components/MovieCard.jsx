import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  /* +movie.rating => movie.rating stringi sayıya çevirir. */
  const rating = +movie.rating;
  const colorRating =
    rating > 9
      ? "green"
      : rating > 7.5
      ? "greenyellow"
      : rating > 5
      ? "orange"
      : "red";
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="flex p-3 hover:shadow-lg cursor-pointer transition border shadow rounded-md flex-col max-sm:flex-row max-sm:gap-5"
    >
      <div className="relative flex justify-center">
        <img
          className="rounded-lg border border-gray-800"
          src={`https://picsum.photos/seed/${movie.id}/200/300`}
          alt="poster"
        />
        <span
          className={`absolute right-[-15px] top-[-15px] md:right-[72px] md:top-[-12px] sm:right-[175px] md:top-[-15px] h-8 w-8 rounded-full flex items-center justify-center font-bold text-white`}
          style={{ backgroundColor: colorRating }}
        >
          {Number(movie.rating).toFixed(1)}
          {/* movie.rating sayıysa Number(movie.rating) sayıya çevirdik ve 2'yi 2.0 yaptık. */}
        </span>
      </div>
      <div className="flex flex-col justify-between pl-4 md:pl-8">
        <h3 className="text-xl font-bold md:mt-4 line-clamp-2">
          {movie.title}
        </h3>

        <p>{movie.year}</p>
        <div className="flex flex-col gap-5">
          <p className="flex gap-2 flex-wrap">
            {movie.genre.map((genre, i) => (
              <span key={i} className="bg-gray-200 py-1 px-2 rounded-md">
                {genre}
              </span>
            ))}
          </p>
          <p className="bg-red-400 rounded-md py-1 px-2 w-fit text-white">
            {movie.language}
          </p>
          <p className="text-sm text-gray-500">{movie.duration}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
