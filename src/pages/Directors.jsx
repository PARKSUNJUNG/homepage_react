import "../styles/Directors.css";
import { useState, useEffect } from "react";

const Directors = () => {
  const [member, setMember] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/corporate/bod/member/list")
      .then((res) => res.json())
      .then((data) => setMember(data))
      .catch((err) => console.error(err));
  }, []);

  const chair = member.filter((m) => m.bodType === "이사회의장");
  const inside = member.filter((m) => m.bodType === "사내이사");
  const outside = member.filter((m) => m.bodType === "사외이사");

  console.log("member", member);
  console.log("inside", inside);

  return (
    <>
      <div className="director_component">
        <div className="director">이사회 의장</div>
        <div className="profile_component">
          {chair.map((m) => (
            <div className="profile" key={m.bodmemId}>
              <div className="photo">
                <img src={m.filePath} alt="사진" />
                <div>{m.name}</div>
              </div>
              <div className="content">
                <div>{m.careerHistory1}</div>
                <div>{m.careerHistory2}</div>
                <div>{m.careerHistory3}</div>
              </div>
              <div className="date">선임일자: {m.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="director_component">
        <div className="director">사내이사</div>
        <div className="profile_component">
          {inside.map((m) => (
            <div className="profile" key={m.bodmemId}>
              <div className="photo">
                <img src={m.filePath} alt="사진" />
                <div>{m.name}</div>
              </div>
              <div className="content">
                <div>{m.careerHistory1}</div>
                <div>{m.careerHistory2}</div>
                <div>{m.careerHistory3}</div>
              </div>
              <div className="date">선임일자: {m.date}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="director_component">
        <div className="director">사외이사</div>
        <div className="profile_component">
          {outside.map((m) => (
            <div className="profile" key={m.bodmemId}>
              <div className="photo">
                <img src={m.filePath} alt="사진" />
                <div>{m.name}</div>
              </div>
              <div className="content">
                <div>{m.careerHistory1}</div>
                <div>{m.careerHistory2}</div>
                <div>{m.careerHistory3}</div>
              </div>
              <div className="date">선임일자: {m.date}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Directors;
