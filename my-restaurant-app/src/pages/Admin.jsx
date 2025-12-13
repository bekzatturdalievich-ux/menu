import React, { useState } from "react";
import { useAppContext } from "../context/hooks.js";

export default function Admin() {
  const { state, dispatch } = useAppContext();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState(null);

  const resetFields = () => {
    setName("");
    setPrice("");
    setImg("");
    setDescription("");
    setEditId(null);
  };

  const addItem = () => {
    if (!name || !price || !img || !description) return;

    dispatch({
      type: "ADD_MENU_ITEM",
      payload: { id: Date.now(), name, price: Number(price), img, description },
    });

    resetFields();
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setName(item.name);
    setPrice(item.price);
    setImg(item.img);
    setDescription(item.description);
  };

  const saveEdit = () => {
    dispatch({
      type: "UPDATE_MENU_ITEM",
      payload: {
        id: editId,
        name,
        price: Number(price),
        img,
        description,
      },
    });

    resetFields();
  };

  const removeItem = (id) => {
    dispatch({ type: "REMOVE_MENU_ITEM", payload: id });
  };

  return (
    <div className="admin-page">
      <h2>Админ-Панель</h2>

      <input
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Цена"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        placeholder="Ссылка на фото"
        value={img}
        onChange={(e) => setImg(e.target.value)}
      />
      <input
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {editId ? (
        <button onClick={saveEdit} style={{ background: "#008e27" }}>
          Сохранить изменения
        </button>
      ) : (
        <button onClick={addItem}>Добавить</button>
      )}

      <h3>Текущие блюда</h3>
      {state.menu.map((item) => (
        <div key={item.id} className="menu-admin-item">
          <img
            src={item.img}
            alt={item.name}
            width={80}
            style={{ borderRadius: "6px", marginRight: "10px" }}
          />

          <span>
            {item.name} — {item.price} сом
          </span>

          <button
            style={{ marginLeft: "10px", background: "#0077cc" }}
            onClick={() => startEdit(item)}
          >
            Редактировать
          </button>

          <button
            style={{ marginLeft: "10px", background: "#e03e00" }}
            onClick={() => removeItem(item.id)}
          >
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}
