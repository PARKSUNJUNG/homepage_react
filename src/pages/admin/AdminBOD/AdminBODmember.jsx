import { Link } from "react-router-dom";
import Button from "../../../components/Button";
import "../../../styles/admin/AdminBOD/AdminBODmember.css";
import { useEffect, useState } from "react";

const AdminBODmember = () => {
  const regPath = "/admin/corporate/bod/member/reg";
  const editPath = "/admin/corporate/bod/member/edit";

  const [member, setMember] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8080/api/corporate/bod/member/list")
      .then((res) => res.json())
      .then((data) => setMember(data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/corporate/bod/member/delete/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.text();
      if (result === "success") {
        alert("삭제가 완료되었습니다.");

        window.location.href = "/admin/corporate/bod/list";
      } else {
        alert("삭제를 실패하였습니다.");
      }
    } catch (err) {
      console.log(err);
      alert("삭제를 실패하였습니다.");
    }
  };

  return (
    <>
      <div className="member">
        <h1>구성원 등록</h1>
        <div className="regbtn">
          <Link to={regPath}>
            <Button variant="regist">등록하기</Button>
          </Link>
        </div>
      </div>

      <table className="table">
        <colgroup>
          <col style={{ width: "3%" }} />
          <col style={{ width: "7%" }} />
          <col style={{ width: "8%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "40%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "10%" }} />
        </colgroup>
        <thead>
          <tr>
            <th>번호</th>
            <th>이름</th>
            <th>구분</th>
            <th>선임일자</th>
            <th>이력</th>
            <th>수정하기</th>
            <th>삭제하기</th>
          </tr>
        </thead>
        <tbody>
          {member.map((member, index) => (
            <tr key={member.bodmemId}>
              <td>{index + 1}</td>
              <td>{member.name}</td>
              <td>{member.bodType}</td>
              <td>{member.date}</td>
              <td>
                <div className="career">
                  <div className="career1">{member.careerHistory1}</div>
                  <div className="career2">{member.careerHistory2}</div>
                  <div className="career3">{member.careerHistory3}</div>
                </div>
              </td>
              <td>
                <div className="editbtn">
                  <Link to={editPath} state={{ member }}>
                    <Button variant="edit">수정하기</Button>
                  </Link>
                </div>
              </td>
              <td>
                <div className="delbtn">
                  <Button
                    variant="delete"
                    onClick={() => handleDelete(member.bodmemId)}
                  >
                    삭제하기
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default AdminBODmember;
