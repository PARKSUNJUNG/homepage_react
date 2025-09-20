import "../styles/Button.css";

const BtnDelete = ({
  type = "button",
  variant = "delete",
  id,
  path,
  successPath,
  onDelete,
}) => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${path}/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.text();

      if (result == "success") {
        console.log("확인");
        window.location.href = successPath;
      } else {
        throw new Error("삭제 요청 실패입니다.");
      }

      if (onDelete) onDelete(id);

      const data = await response.json;
      alert("삭제되었습니다.");
    } catch (error) {
      alert("삭제를 실패했습니다.");
      console.log(error);
    }
  };

  return (
    <button className={`btn btn-${variant}`} type={type} onClick={handleSubmit}>
      삭제하기
    </button>
  );
};

export default BtnDelete;
