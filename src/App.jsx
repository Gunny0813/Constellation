import "./App.css";
import Constellation from "./components/Constellation";
import Header from "./components/Header";
import InputBirth from "./components/InputBirth";
import Lucky from "./components/Lucky";
import { useState } from "react";

function App() {
  const [zodiac, setZondiac] = useState("");
  const [fortune, setFortune] = useState("");

  const fortuneList = [
    "오늘은 새로운 기회가 찾아올 수 있어요.",
    "기분 좋은 하루가 될 거예요.",
    "작은 선택이 큰 변화를 만들 수 있어요.",
    "주변 사람들의 도움을 받을 수 있는 날이에요.",
    "마음을 편하게 먹으면 좋은 일이 생깁니다.",
    "좋은 인연이 다가올 수 있어요.",
    "작은 행운이 당신을 기다리고 있어요.",

    "예상치 못한 지출이 생길 수 있으니 조심하세요.",
    "사람들과의 갈등에 주의가 필요합니다.",
    "피곤함이 쌓일 수 있으니 무리하지 마세요.",
    "오늘은 중요한 결정을 뒤로 미루는 게 좋아요.",
    "작은 실수가 큰 영향을 줄 수 있습니다.",
    "마음을 급하게 먹으면 손해를 볼 수 있어요.",
    "주변의 유혹에 흔들리지 않도록 하세요.",
  ];

  const getZodiacSign = (month, day) => {
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19))
      return "양자리";
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20))
      return "황소자리";
    if ((month === 5 && day >= 21) || (month === 6 && day <= 21))
      return "쌍둥이자리";
    if ((month === 6 && day >= 22) || (month === 7 && day <= 22))
      return "게자리";
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22))
      return "사자자리";
    if ((month === 8 && day >= 23) || (month === 9 && day <= 23))
      return "처녀자리";
    if ((month === 9 && day >= 24) || (month === 10 && day <= 22))
      return "천칭자리";
    if ((month === 10 && day >= 23) || (month === 11 && day <= 22))
      return "전갈자리";
    if ((month === 11 && day >= 23) || (month === 12 && day <= 24))
      return "사수자리";
    if ((month === 12 && day >= 25) || (month === 1 && day <= 19))
      return "염소자리";
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18))
      return "물병자리";
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20))
      return "물고기자리";
    return "";
  };

  const handleBirthSubmit = async (birth) => {
    const [year, month, day] = birth.split("-").map(Number);
    const zodiacSign = getZodiacSign(month, day);
    setZondiac(zodiacSign);

    const ranFortune =
      fortuneList[Math.floor(Math.random() * fortuneList.length)];
    setFortune(ranFortune);
  };

  return (
    <div className="App">
      <Header />
      <InputBirth onBirthSubmit={handleBirthSubmit} />
      <Constellation result={zodiac} />
      <Lucky fortune={fortune} />
    </div>
  );
}

export default App;
