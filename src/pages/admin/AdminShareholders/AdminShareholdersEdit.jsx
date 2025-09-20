import Button from "../../../components/Button";
import "../../../styles/Table.css";
import "../../../styles/admin/AdminShareholdersReg.css";
import { useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers";
import { useLocation } from "react-router-dom";
import dayjs from "dayjs";
import { v4 as uuidv4 } from "uuid";

const AdminShareholdersEdit = () => {
  const location = useLocation();
  const { shareholders } = location.state || {};

  const [date, setDate] = useState(dayjs(shareholders.date));
  const [table, setTable] = useState(
    shareholders.map((s, index) => ({
      id: s.shareId ?? uuidv4(),
      shareId: s.shareId,
      round: index + 1,
      contents: s.contents,
      decision: s.decision,
      date: date.format("YYYY-MM-DD"),
      menuId: s.menuId,
      useYn: s.useYn,
    }))
  );

  // table 업데이트 함수
  const handleChange = (id, name, value) => {
    setTable((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [name]: value } : row))
    );
  };

  const commonMenuId = table.length > 0 ? table[0].menuId : null;

  // row 추가
  const addTable = () => {
    const newRow = {
      id: uuidv4(),
      shareId: null,
      contents: "",
      decision: "가결",
      date: date.format("YYYY-MM-DD"),
      menuId: commonMenuId,
      useYn: "Y",
    };
    setTable((prev) => [...prev, newRow]);
  };

  // row 삭제
  const delTable = (id) => {
    setTable((prev) =>
      prev
        .map((row) =>
          row.id === id
            ? row.shareId
              ? { ...row, useYn: "N" } // 기존 DB row → useYn=N
              : null // 새로 추가된 row → 배열에서 제거
            : row
        )
        .filter(Boolean)
    );
  };

  // 서버 전송
  const handleSubmit = async () => {
    const payload = table.map((row, _, arr) => {
      const visibleRows = arr.filter((r) => r.useYn !== "N");
      const newRound =
        row.useYn !== "N"
          ? visibleRows.findIndex((r) => r.id === row.id) + 1
          : row.round; // 삭제된 row는 기존 round 유지
      return { ...row, round: newRound };
    });

    const response = await fetch(
      "http://localhost:8080/api/corporate/shareholders/edit",
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      }
    );

    if (!response.ok) throw new Error("서버 오류입니다.");
    const result = await response.text();
    if (result === "success") {
      alert("수정이 완료되었습니다.");
      window.location.href = "/admin/corporate/shareholders/list";
    } else {
      alert("수정을 실패했습니다.");
    }
  };

  return (
    <>
      <table className="table_col">
        <tbody>
          <tr className="date">
            <th>주총일자</th>
            <td>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  format="YYYY / MM / DD"
                  value={date}
                  onChange={(newDate) => {
                    setDate(newDate);
                    setTable((prev) =>
                      prev.map((row) => ({
                        ...row,
                        date: newDate.format("YYYY-MM-DD"),
                      }))
                    );
                  }}
                />
              </LocalizationProvider>
            </td>
          </tr>
        </tbody>
      </table>

      {table
        .filter((row) => row.useYn !== "N")
        .map((row, index) => (
          <table className="table_col" key={row.id}>
            <tbody>
              <tr>
                <th>의안번호</th>
                <td>
                  <div className="number">
                    <div className="index">{index + 1}</div>
                    <Button variant="delete" onClick={() => delTable(row.id)}>
                      삭제하기
                    </Button>
                  </div>
                </td>
              </tr>
              <tr className="content">
                <th>결의내용</th>
                <td>
                  <textarea
                    name="contents"
                    value={row.contents}
                    onChange={(e) =>
                      handleChange(row.id, "contents", e.target.value)
                    }
                  />
                </td>
              </tr>
              <tr className="decision">
                <th>의결사항</th>
                <td>
                  <div>
                    {["가결", "부결", "보류", "철회", "조건부 가결"].map(
                      (option) => (
                        <label key={option}>
                          <input
                            type="radio"
                            name={`decision-${row.id}`}
                            value={option}
                            checked={row.decision === option}
                            onChange={() =>
                              handleChange(row.id, "decision", option)
                            }
                          />
                          <span>{option}</span>
                        </label>
                      )
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        ))}

      <div className="share-btn">
        <Button className="add-btn" onClick={addTable}>
          의안추가
        </Button>
        <Button variant="edit" onClick={handleSubmit}>
          수정하기
        </Button>
      </div>
    </>
  );
};

export default AdminShareholdersEdit;
