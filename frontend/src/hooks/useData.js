import { useContext } from "react";
import { DataContext } from "../context/DataProvider";

export default function useData() {
  const data = useContext(DataContext);

  if (data === null) {
    throw new Error("useData must be used within a DataProvider");
  }

  return data;
}
