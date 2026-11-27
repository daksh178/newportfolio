import { cn } from "../../utils/cn.js";

export default function Container({ children, className, as: Tag = "div", id }) {
  return (
    <Tag id={id} className={cn("shell", className)}>
      {children}
    </Tag>
  );
}
