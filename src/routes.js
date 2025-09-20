import Introduce from "./pages/Introduce";
import Direction from "./pages/Direction";
import Shareholders from "./pages/Shareholders";
import Directors from "./pages/Directors";
import EsgResult from "./pages/EsgResult";
import EsgStrategy from "./pages/EsgStrategy";
import Stock from "./pages/Stock";
import Ir from "./pages/Ir";
import Press from "./pages/Press";
import Notice from "./pages/Notice";

export const routes = [
  { path: "/group/introduce", component: Introduce, menuId: 6 },
  { path: "/group/direction", component: Direction, menuId: 7 },
  { path: "/corporate/shareholders", component: Shareholders, menuId: 8 },
  { path: "/corporate/directors", component: Directors, menuId: 9 },
  { path: "/esg/EsgResult", component: EsgResult, menuId: 10 },
  { path: "/esg/EsgStrategy", component: EsgStrategy, menuId: 11 },
  { path: "/investment/Stock", component: Stock, menuId: 12 },
  { path: "/investment/Ir", component: Ir, menuId: 13 },
  { path: "/pr/Press", component: Press, menuId: 14 },
  { path: "/pr/Notice", component: Notice, menuId: 15 },
];
