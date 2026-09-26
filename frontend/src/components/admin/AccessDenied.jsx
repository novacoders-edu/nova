import { useEffect } from "react";
import { notify } from "../ui/Toastify";

const AccessDenied = () => {
  useEffect(() => {
    notify.error("Access denied. You do not have administrative privileges.");
  }, []);

  return null;
};

export default AccessDenied;
