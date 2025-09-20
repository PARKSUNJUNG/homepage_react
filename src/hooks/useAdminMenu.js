import { useState, useEffect } from "react";

export default function useAdminMenu() {
  const [menus, setMenus] = useState([]);
  const [parent, setParent] = useState([]);
  const [child, setChild] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/menucode")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error(err));
  }, []);

  // 부모 메뉴
  useEffect(() => {
    const parentMenu = menus
      .filter((menu) => menu.menuId !== 1)
      .map((menu) => ({
        id: menu.menuId,
        name: menu.menuName,
        subMenu: menu.subMenu,
      }));

    setParent(parentMenu);
  }, [menus]);

  // 자식 메뉴
  useEffect(() => {
    const childMenu = parent.flatMap((m) =>
      m.subMenu?.map((sub) => ({
        id: sub.menuId,
        name: sub.menuName,
      }))
    );

    setChild(childMenu);
  }, [parent]);

  return { parent, child };
}
