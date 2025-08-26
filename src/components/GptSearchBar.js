import { useSelector, useDispatch } from "react-redux";
import { useRef } from "react";
import { lang } from "../utils/languageConstants";
import openai from "../utils/openai";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const searchText = useRef(null);
  const dispatch = useDispatch();
  const appConfig = useSelector((store) => store.config);

  const searchMovieTMDB = async (movie) => {
    const movieInfo = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );

    const json = await movieInfo.json();

    return json.results;
  };

  const handleGptSearch = async () => {
    const gptQuety =
      "Act as a Movie Recommendation System and suggest me the movies for query given ahead. Query is - " +
      searchText.current.value +
      ". Give me the only 5 movies like the example result given ahead. Example Result - Three Idiots, Gajani, Andaz Apna Apna, Hum Aapke Hain Kon, Koi Mil Gaya. Please mention comma seperated list in result.";

    const gptResults = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "user", content: gptQuety }],
    });

    const movieList = gptResults?.choices?.[0]?.message?.content?.split(", ");

    const promiseArr = movieList.map((movie) => searchMovieTMDB(movie));

    const movieSearchResults = await Promise.all(promiseArr);
    dispatch(
      addGptMovieResult({
        movieResults: movieSearchResults,
        movieNames: movieList,
      })
    );
  };

  return (
    <div className="pt-[45%] md:pt-[10%] flex justify-center">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full md:w-1/2 bg-black grid grid-cols-12"
      >
        <input
          ref={searchText}
          className="p-4 m-4 col-span-9"
          placeholder={lang[appConfig.lang]["gptSearchPlaceholder"]}
        />
        <button
          onClick={handleGptSearch}
          className="bg-red-500 py-2 px-4 m-4 col-span-3 text-white"
        >
          {lang[appConfig.lang]["search"]}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
