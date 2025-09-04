import { useState } from "react";
import LockIconButton from "./components/LockIconButton";

function App() {
  const [isLocked, setIsLocked] = useState(false);

  return (
    <>
    <div className="p-48 flex flex-col gap-8 items-start">
      <LockIconButton isLocked={isLocked} onClick={() => setIsLocked(!isLocked)} />
    </div>
    </>
  )
}

export default App
