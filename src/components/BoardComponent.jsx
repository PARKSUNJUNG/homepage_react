import Button from "./Button";
import "../styles/BoardComponent.css";
import { Link } from "react-router-dom";

const BoardComponent = ({ regPath }) => {
  return (
    <div className="board_component">
      <div>전체 0건</div>
      <Link to={regPath}>
        <Button variant="registList">등록하기</Button>
      </Link>
    </div>
  );
};

export default BoardComponent;
