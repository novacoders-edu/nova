import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const notify = {
  success: (message, options) => toast.success(message, options),
  error: (message, options) => toast.error(message, options),
  info: (message, options) => toast.info(message, options),
  warning: (message, options) => toast.warning(message, options),
  dismiss: (toastId) => toast.dismiss(toastId),
};

const Toastify = () => (
  <ToastContainer position="top-right" autoClose={3000} theme="dark" />
);

export default Toastify;
