"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

//TOODO: Convertir el contador en un componente y hacer la redirección desde el servidor
export default function EmailLoginSuccess() {
  const [remainingSeconds, setRemainingSeconds] = useState(5000);
  const router = useRouter();
  const session = useSession();

  useEffect(() => {
    const closeWindow = () => {
      window.close();
    };

    const timeoutId = setTimeout(closeWindow, remainingSeconds * 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [remainingSeconds]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setRemainingSeconds((prevSeconds) => prevSeconds - 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (session.status == "unauthenticated") {
      router.push(window.location.origin)
    }

  })

  return (
    <div>
      <h1 style={{ position: "absolute", left: "0", right: "0" }}>
        Email Login Success. This window will close in {remainingSeconds}{" "}
        seconds
      </h1>
    </div>
  );
}
