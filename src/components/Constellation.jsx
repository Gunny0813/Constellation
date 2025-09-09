import QuestionImg from "../assets/Question.png";
import AriesImg from "../assets/AriesImg.png";
import PiscesImg from "../assets/PiscesImg.png";
import AquariusImg from "../assets/AquariusImg.png";
import CancerImg from "../assets/CancerImg.png";
import CapricornImg from "../assets/CapricornImg.png";
import GeminiImg from "../assets/GeminiImg.png";
import LibraImg from "../assets/LibraImg.png";
import SagittariusImg from "../assets/SagittariusImg.png";
import ScorpioImg from "../assets/ScorpioImg.png";
import TaurusImg from "../assets/TaurusImg.png";
import VirgoImg from "../assets/VirgoImg.png";
import LeoImg from "../assets/LeoImg.png";
const zodiacImages = {
  양자리: AriesImg,
  황소자리: TaurusImg,
  쌍둥이자리: GeminiImg,
  게자리: CancerImg,
  사자자리: LeoImg,
  처녀자리: VirgoImg,
  천칭자리: LibraImg,
  전갈자리: ScorpioImg,
  사수자리: SagittariusImg,
  염소자리: CapricornImg,
  물병자리: AquariusImg,
  물고기자리: PiscesImg,
};

const Constellation = ({ result }) => {
  const zodiacImg = zodiacImages[result] || QuestionImg;
  return (
    <div>
      <h2>당신의 별자리는?</h2>
      <img
        src={zodiacImg}
        alt={result || "물음표"}
        style={{ width: "500px", height: "500px" }}
      />
      <p>
        당신의 별자리는 <strong>{result || "?"}</strong>입니다
      </p>
    </div>
  );
};
export default Constellation;
