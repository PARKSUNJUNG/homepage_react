import Button from "../../../components/Button";
import BtnDelete from "../../../components/BtnDelete";
import "../../../styles/Table.css";
import "../../../styles/admin/AdminShareholders.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AdminShareholders = () => {
  const regPath = "/admin/corporate/shareholders/register";
  const editPath = "/admin/corporate/shareholders/edit";
  const successPath = "/admin/corporate/shareholders/list";

  const [shareholders, setShareholders] = useState([]);
  const [yearlist, setYearlist] = useState([]);
  const [year, setYear] = useState(null);

  useEffect(() => {
    const initialData = async () => {
      try {
        // 최신연도 + 게시글
        const res = await fetch(
          "http://localhost:8080/api/corporate/shareholders/list?year=latest"
        );
        const data = await res.json();
        setShareholders(data);

        const current = data[0].year;
        if (data.length > 0) {
          setYear(current);
        }

        // 연도 목록
        const resYear = await fetch(
          "http://localhost:8080/api/corporate/shareholders/year"
        );
        const yearData = await resYear.json();
        setYearlist(yearData);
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

  // 삭제 요청
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!year) return;
    try {
      const response = await fetch(
        `http://localhost:8080/api/corporate/shareholders/delete/${year}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.text();

      if (result == "success") {
        console.log("확인");
        window.location.href = successPath;
      } else {
        throw new Error("삭제 요청 실패입니다.");
      }
      alert("삭제되었습니다.");
    } catch (error) {
      alert("삭제를 실패했습니다.");
      console.log(error);
    }
  };

  return (
    <>
      <div className="board_component">
        <select className="year" name="year" value={year} onChange={yearChange}>
          {yearlist.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        <div className="date">주총일자: {date}</div>
        <div className="regbtn">
          <Link to={regPath}>
            <Button variant="regist">등록하기</Button>
          </Link>
        </div>
        <div className="editbtn">
          <Link to={editPath} state={{ shareholders }}>
            <Button variant="edit">수정하기</Button>
          </Link>
        </div>
        <div className="delbtn">
          <Button variant="delete" onClick={handleSubmit}>
            삭제하기
          </Button>
        </div>
      </div>

      <table className="table">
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

export default AdminShareholders;
