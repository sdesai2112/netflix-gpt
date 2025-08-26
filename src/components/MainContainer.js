import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

const MainContainer = () => {
  const nowPlayingMovies = useSelector(
    (store) => store.movies.nowPlayingMovies
  );
  if (!nowPlayingMovies) return;

  const { id, original_title, overview } = nowPlayingMovies[0];

  return (
    <div className="pt-[30%] md:pt-0 bg-black md:bg-none">
      <VideoTitle title={original_title} overview={overview} />
      <VideoBackground movieId={id} />
    </div>
  );
};

export default MainContainer;
