import { useEffect, useState } from "react";
import "../styles/Shareholders.css";

const Shareholders = () => {
  const [shareholders, setShareholders] = useState([]);
  const [yearList, setYearList] = useState([]);
  const [year, setYear] = useState(null);

  useEffect(() => {
    const initialData = async () => {
      try {
        // 최신 연도 + 게시글
        const res = await fetch(
          "http://localhost:8080/api/corporate/shareholders/list?year=latest"
        );
        const data = await res.json();
        setShareholders(data);

        const current = data[0].year;
        if (data.length > 0) setYear(current);

        // 연도 목록
        const resYear = await fetch(
          "http://localhost:8080/api/corporate/shareholders/year"
        );
        const yearData = await resYear.json();
        setYearList(yearData);
      } catch (err) {
        console.error(err);
      }
    };

    initialData();
  }, []);

  useEffect(() => {
    if (!year) return;
    fetch(`http://localhost:8080/api/corporate/shareholders/list?year=${year}`)
      .then((res) => res.json())
      .then((data) => setShareholders(data))
      .catch((err) => console.error(err));
  }, [year]);

  const yearChange = (e) => {
    const newYear = e.target.value;
    setYear(newYear);
  };

  const date = [...new Set(shareholders.map((s) => s.date))];

  return (
    <>
      <div className="share_component">
        <div className="title">
          <strong>{year}년 정기 주주총회</strong>
        </div>
        <div className="date">(주총일자 : {date})</div>
        <select className="year" name="year" value={year} onChange={yearChange}>
          {yearList.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <table className="share_table">
        <colgroup>
          <col style={{ width: "6%" }} />
          <col style={{ width: "25%" }} />
          <col style={{ width: "6%" }} />
        </colgroup>
        <thead>
          <tr>
            <th>의안번호</th>
            <th>결의내용</th>
            <th>의결사항</th>
          </tr>
        </thead>
        <tbody>
          {shareholders.map((s) => (
            <tr key={s.shareId}>
              <td>{s.round}</td>
              <td>{s.contents}</td>
              <td>{s.decision}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Shareholders;
