import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const GptMovieSuggestions = () => {
  const gptResults = useSelector((store) => store.gpt);
  const { movieNames, movieResults } = gptResults;

  if (!movieNames || !movieResults) return;

  return (
    <div className="p-4 bg-black bg-opacity-90 ">
      {movieResults.map((movieList, index) => (
        <MovieList
          key={movieNames[index]}
          title={movieNames[index]}
          movies={movieList}
        />
      ))}
    </div>
  );
};

export default GptMovieSuggestions;
