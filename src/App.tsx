// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
//
// CP1 หน้าจอนิ่ง (ยังไม่มี state)
//   - const items = loadItems();
//   - ใส่ <EquipmentList items={items} />
//   - แสดงบรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" นับที่ว่างด้วย listAvailable(items)
//
// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts

import { useState } from "react";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { saveItems, loadItems } from "./data/store";
import { addItem, borrowItem, listAvailable, removeItem, returnItem } from "./domain/borrowRules";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import type { Equipment } from "./types";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const availableCount = listAvailable(items).length;

  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleBorrow(id: number): void {
    try {
      const nextItems = borrowItem(items, id, USER_ID);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  function handleReturn(id: number): void {
    try {
      const nextItems = returnItem(items, id);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
    }
  }

  function handleRemove(id: number): void {
    const nextItems = removeItem(items, id);
    setItems(nextItems);
    saveItems(nextItems);
    setMessage("");
  }

  function handleAdd(name: string): boolean {
    try {
      const nextItems = addItem(items, name);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : String(error));
      return false;
    }
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>
      {message !== "" && <p role="alert">{message}</p>}
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
