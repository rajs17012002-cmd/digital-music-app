import SongTemplate from "./SongTemplate";
import DCImg from "../../assets/DC4k.jpg";

const DC = () => {
  return (
    <SongTemplate
      title="DC"
      image={DCImg}
      starring="Lokesh Kanagaraj, Wamiqa Gabbi"
      music="Anirudh Ravichander"
      director="Arun Matheswaran"
      downloads="65,650+"
      songName="Ain't Nobody"
      audio128="1765954954942-Ain't Nobody.mp3"
      audio320="1765954954942-Ain't Nobody.mp3"
    />
  );
};

export default DC;
