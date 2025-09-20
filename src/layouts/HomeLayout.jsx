import Header from "../components/Header";
import Main from "../pages/Main";

const HomeLayout = () => {
  return (
    <div className="main_background">
      <Header bgcolor={"bgdark"} />
      <Main />
    </div>
  );
};

export default HomeLayout;
