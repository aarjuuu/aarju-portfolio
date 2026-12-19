import { ArrowRight, ArrowUpRight } from "./Icons.jsx";
import "./Button.css";

const icons = {
  right: ArrowRight,
  "up-right": ArrowUpRight,
};

export default function Button({ href, variant = "solid", icon, children , download}) {
  const Icon = icon ? icons[icon] : null;

  return (
    <a className={`button button--${variant}`} href={href} download={download}>
      {children}
      {Icon && <Icon />}
    </a>
  );
}