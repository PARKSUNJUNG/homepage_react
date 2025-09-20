import "../../../styles/Table.css";
import "../../../styles/admin/AdminBOD/AdminBODmemberReg.css";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers";
import Button from "../../../components/Button";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { adminRoutes } from "../../../adminRoutes";

const AdminBODmemberReg = () => {
  // menuId
  const location = useLocation();
  const route = adminRoutes.find((r) => r.path === location.pathname);
  const menuId = route.menuId;

  const [image, setImage] = useState(null);
  const [form, setForm] = useState({
    menuId: menuId,
    name: "",
    bodType: "사내이사",
    date: null,
    careerHistory1: null,
    careerHistory2: null,
    careerHistory3: null,
    photo: null,
    useYn: "Y",
  });

  // 입력값 변경
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // 파일 입력값 변경
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
      setForm((prev) => ({ ...prev, photo: file }));
    }
  };

  // 날짜 입력값 변경
  const handleDateChange = (newValue) => {
    setForm((prev) => ({ ...prev, date: newValue }));
  };

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image);
    };
  }, [image]);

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
        "http://localhost:8080/api/corporate/bod/member/register",
        {
          method: "POST",
          body: payload,
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("서버 오류입니다.");
      }

      const result = await response.text(); // 서버에서 'success' 반환한다고 가정
      if (result === "success") {
        alert("등록이 완료되었습니다.");
        window.location.href = "/admin/corporate/bod/list";
      } else {
        alert("등록을 실패했습니다.");
      }
    } catch (err) {
      alert("등록을 실패했습니다.");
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
                  {image ? (
                    <img src={image} alt="사진 미리보기" />
                  ) : (
                    <span>No Image</span>
                  )}
                </div>

                <label htmlFor="photo">사진 업로드</label>
                <input
                  id="photo"
                  type="file"
                  name="photo"
                  onChange={handleFileChange}
                ></input>
              </div>
            </td>
          </tr>
          <tr className="name">
            <th>이름</th>
            <td>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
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
                      name="bodType"
                      value={option}
                      defaultChecked={index === 1}
                      onChange={handleChange}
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
                    onChange={handleDateChange}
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
                name="careerHistory1"
                value={form.careerHistory1}
                onChange={handleChange}
              />
            </td>
          </tr>
          <tr>
            <th>이력2</th>
            <td>
              <input
                type="text"
                name="careerHistory2"
                value={form.careerHistory2}
                onChange={handleChange}
              />
            </td>
          </tr>
          <tr>
            <th>이력3</th>
            <td>
              <input
                type="text"
                name="careerHistory3"
                value={form.careerHistory3}
                onChange={handleChange}
              />
            </td>
          </tr>
        </tbody>
      </table>

      <div className="member-btn">
        <Button variant="regist" onClick={handleSubmit}>
          등록하기
        </Button>
      </div>
    </>
  );
};

export default AdminBODmemberReg;
