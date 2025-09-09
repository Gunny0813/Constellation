import "./Lucky.css";

const Lucky = ({ fortune }) => {
  return (
    <div>
      <h2>오늘의 운세</h2>
      <div className="todayLuck">
        <strong>{fortune}</strong>
      </div>
    </div>
  );
};

export default Lucky;
