import Button from "../../../components/Button";
import "../../../styles/Table.css";
import "../../../styles/admin/AdminShareholdersReg.css";
import { useState } from "react";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers";
import { useLocation } from "react-router-dom";
import { adminRoutes } from "../../../adminRoutes";

const AdminShareholdersReg = () => {
  const [date, setDate] = useState(null);
  const [table, setTable] = useState([
    { id: 1, contents: "", decision: "가결" },
  ]);
  const [nextId, setNextId] = useState(2);

  const addTable = () => {
    setTable([...table, { id: nextId, contents: "", decision: "가결" }]);
    setNextId(nextId + 1);
  };

  const delTable = (id) => {
    setTable(table.filter((t) => t.id !== id));
  };

  const handleChange = (id, name, value) => {
    setTable((prev) =>
      prev.map((num) => (num.id === id ? { ...num, [name]: value } : num))
    );
  };

  // menuId
  const location = useLocation();
  const route = adminRoutes.find((r) => r.path === location.pathname);
  const menuId = route.menuId;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const arr = table.map((m, index) => ({
      menuId,
      date,
      round: index + 1,
      ...m,
    }));

    try {
      const response = await fetch(
        "http://localhost:8080/api/corporate/shareholders/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(arr),
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("서버 오류입니다.");
      }

      const result = await response.text(); // 서버에서 'success' 반환한다고 가정
      if (result === "success") {
        alert("등록이 완료되었습니다.");
        window.location.href = "/admin/corporate/shareholders/list";
      } else {
        alert("등록을 실패했습니다.");
      }

      setDate(null);
      setTable({
        id: "",
        contents: "",
        decision: "가결",
      });
      setNextId(2);
    } catch (error) {
      alert("등록을 실패했습니다.");
      console.log(error);
    }
  };

  return (
    <>
      <form>
        <input type="hidden" name="menuId" value={menuId} />
        <table className="table_col">
          <tbody>
            <tr className="date">
              <th>주총일자</th>
              <td>
                <div>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      className="datePicker"
                      format="YYYY / MM / DD"
                      value={date}
                      onChange={(date) => {
                        setDate(date);
                      }}
                    />
                  </LocalizationProvider>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {table.map((table, index) => (
          <table className="table_col" key={table.id}>
            <tbody>
              <tr>
                <th>의안번호</th>
                <td>
                  <div className="number">
                    <div className="index">{index + 1}</div>
                    <input type="hidden" name="round" value={index + 1}></input>
                    <Button variant="delete" onClick={() => delTable(table.id)}>
                      삭제하기
                    </Button>
                  </div>
                </td>
              </tr>
              <tr className="content">
                <th>결의내용</th>
                <td>
                  <div>
                    <textarea
                      name="contents"
                      value={table.contents}
                      onChange={(e) =>
                        handleChange(table.id, "contents", e.target.value)
                      }
                    />
                  </div>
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
                            name={`decision-${table.id}`}
                            value={option}
                            checked={table.decision === option}
                            onChange={() =>
                              handleChange(table.id, "decision", option)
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
          <Button variant="regist" onClick={handleSubmit}>
            등록하기
          </Button>
        </div>
      </form>
    </>
  );
};

export default AdminShareholdersReg;
