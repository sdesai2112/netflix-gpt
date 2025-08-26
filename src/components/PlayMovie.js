import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_OPTIONS } from "../utils/constants";

const PlayMovie = () => {
  const [video, setVideo] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    !video && getMovieVideos();
  }, []);

  const getMovieVideos = async () => {
    const movieVideos = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos`,
      API_OPTIONS
    );

    let data = await movieVideos.json();
    let clipData = data.results.filter((d) => d.type.toLowerCase() === "clip");

    if (clipData?.length === 0) clipData = data?.results[0];

    setVideo(clipData?.[0]);
  };

  if (!video) {
    return (
      <div className="font-bold text-center text-red-800 text-5xl pt-32">
        Sorry..!! Video Doesn't Exist..!!
      </div>
    );
  }
  return (
    <div className="w-screen">
      <iframe
        className="w-screen aspect-video"
        src={
          "https://www.youtube.com/embed/" + video?.key + "?&autoplay=1&mute=0"
        }
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      ></iframe>
    </div>
  );
};

export default PlayMovie;
