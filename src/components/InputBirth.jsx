import { useState } from "react";
import "./InputBirth.css";
const InputBirth = ({ onBirthSubmit }) => {
  const [birth, setBirth] = useState("");

  const handleClick = () => {
    if (birth) {
      onBirthSubmit(birth);
    }
  };

  const handleChange = (e) => {
    setBirth(e.target.value);
  };

  return (
    <div className="InputBirth">
      <input
        onChange={handleChange}
        value={birth}
        placeholder="생일을 입력해주세요! (YYYY-MM-DD)"
      />
      <button onClick={handleClick}>확인</button>
    </div>
  );
};

export default InputBirth;
