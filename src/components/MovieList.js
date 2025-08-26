import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  return (
    <div className="px-2">
      <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
      <div className="flex  py-4">
        <div className="flex">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              poster_path={movie.poster_path}
              id={movie.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
