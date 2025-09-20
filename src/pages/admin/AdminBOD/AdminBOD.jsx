import "../../../styles/admin/AdminBOD/AdminBOD.css";
import { useState } from "react";
import AdminBODReg from "./AdminBODReg";
import AdminBODcontent from "./AdminBODcontent";
import AdminBODmember from "./AdminBODmember";

const AdminBOD = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  return (
    <>
      <nav className="bod-tab-btn">
        <button onClick={() => setActiveTab("tab1")}>구성원 등록</button>
        <button onClick={() => setActiveTab("tab2")}>위원회 등록</button>
        <button onClick={() => setActiveTab("tab3")}>위원회 내용 등록</button>
      </nav>

      <div>{activeTab === "tab1" && <AdminBODmember />}</div>
      <div>{activeTab === "tab2" && <AdminBODReg />}</div>
      <div>{activeTab === "tab3" && <AdminBODcontent />}</div>
    </>
  );
};

export default AdminBOD;
