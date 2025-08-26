import { useNavigate } from "react-router-dom";
import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ poster_path, id }) => {
  const navigate = useNavigate();

  return (
    poster_path && (
      <div
        className="w-40 md:w-48 pr-4"
        onClick={() => {
          navigate("/movie/" + id);
        }}
      >
        <img alt="movie-poster" src={IMG_CDN_URL + poster_path} />
      </div>
    )
  );
};

export default MovieCard;
