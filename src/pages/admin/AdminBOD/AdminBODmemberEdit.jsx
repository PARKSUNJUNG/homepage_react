import "../../../styles/Table.css";
import "../../../styles/admin/AdminBOD/AdminBODmemberReg.css";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers";
import Button from "../../../components/Button";
import { useLocation } from "react-router-dom";
import dayjs from "dayjs";
import { useState } from "react";

const AdminBODmemberEdit = () => {
  const location = useLocation();
  const { member } = location.state || {};

  const memberdate = member?.date ? dayjs(member.date) : null;

  const [form, setForm] = useState({
    ...member,
    date: memberdate,
    photo: null,
  });

  const handleSubmit = async () => {
    try {
      const payload = new FormData();
      for (const key in form) {
        if (key !== "date" && key !== "photo" && form[key] !== null)
          payload.append(key, form[key]);
      }

      if (form.date) {
        payload.append("date", form.date.format("YYYY-MM-DD"));
      }

      if (form.photo) {
        payload.append("photo", form.photo);
      }

      const response = await fetch(
        "http://localhost:8080/api/corporate/bod/member/edit",
        {
          method: "PUT",
          body: payload,
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("서버 오류입니다.");
      }

      const result = await response.text(); // 서버에서 'success' 반환한다고 가정
      if (result === "success") {
        alert("수정이 완료되었습니다.");
        window.location.href = "/admin/corporate/bod/list";
      } else {
        alert("수정을 실패했습니다.");
      }
    } catch (err) {
      alert("수정을 실패했습니다.");
      console.log(err);
    }
  };

  return (
    <>
      <table className="table_col">
        <tbody className="bod">
          <tr>
            <th>사진</th>
            <td>
              <div className="bod_photo_wrapper">
                <div className="bod_photo">
                  <img
                    src={form.filePath || member.filePath}
                    alt="사진 미리보기"
                  />
                </div>

                <label htmlFor="photo">사진 업로드</label>
                <input
                  id="photo"
                  type="file"
                  name="photo"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setForm({
                      ...form,
                      photo: file,
                      filePath: URL.createObjectURL(file),
                    });
                  }}
                ></input>
              </div>
            </td>
          </tr>
          <tr className="name">
            <th>이름</th>
            <td>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </td>
          </tr>
          <tr className="division">
            <th>구분</th>
            <td>
              <div>
                {["이사회의장", "사내이사", "사외이사"].map((option, index) => (
                  <label key={index}>
                    <input
                      type="radio"
                      name="division"
                      value={option}
                      checked={form.bodType === option}
                      onChange={(e) =>
                        setForm({ ...form, bodType: e.target.value })
                      }
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </td>
          </tr>
          <tr>
            <th>선임일자</th>
            <td>
              <div>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    className="datePicker"
                    format="YYYY / MM / DD"
                    value={form.date}
                    onChange={(newValue) =>
                      setForm({ ...form, date: newValue })
                    }
                  />
                </LocalizationProvider>
              </div>
            </td>
          </tr>
          <tr>
            <th>이력1</th>
            <td>
              <input
                type="text"
                value={form.careerHistory1}
                onChange={(e) =>
                  setForm({ ...form, careerHistory1: e.target.value })
                }
              />
            </td>
          </tr>
          <tr>
            <th>이력2</th>
            <td>
              <input
                type="text"
                value={form.careerHistory2}
                onChange={(e) =>
                  setForm({ ...form, careerHistory2: e.target.value })
                }
              />
            </td>
          </tr>
          <tr>
            <th>이력3</th>
            <td>
              <input
                type="text"
                value={form.careerHistory3}
                onChange={(e) =>
                  setForm({ ...form, careerHistory3: e.target.value })
                }
              />
            </td>
          </tr>
        </tbody>
      </table>

      <div className="member-btn">
        <Button variant="edit" onClick={handleSubmit}>
          수정하기
        </Button>
      </div>
    </>
  );
};

export default AdminBODmemberEdit;
