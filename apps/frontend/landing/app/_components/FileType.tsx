
import { animate, useAnimate } from "framer-motion";
import { ReactElement } from "react";

export default function FileType({
  icon,
  text,
}: {
  icon: ReactElement;
  text: string;
}) {

    const [scope, animate] = useAnimate();

    function handleMouseEnter() {
        console.log("Mouse enter");
         animate(
            scope.current,
            { y: -35 },
            { duration: 0.5 }
          );

    }

    function handleMouseLeave() {
        console.log("Mouse leave");
        animate(
            scope.current,
            { y: 0},
            { duration: 0.5 }
          );
    }


    


  return (
    <div ref={scope} style={{ position: "relative" }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {icon}
      <p
        style={{
          position: "absolute",
          color: "#000",
          bottom: "40px",
          left: "55px",
          fontWeight: "bold",
          cursor: "default"
        }}
      >
        {text}
      </p>
    </div>
  );
}
