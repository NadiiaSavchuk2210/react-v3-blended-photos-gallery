import { createPortal } from "react-dom";
import style from "./Loader.module.css";
import { ScaleLoader } from "react-spinners";

export default function Loader() {
  return createPortal(<div className={style.backdrop}><ScaleLoader color="#1ad05d" /></div>, document.body)
}
