import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Calculator from "../components/Calculator";

export default function Page() {
  return (
    <Lesson slug="computed">
      <Island when="load">
        <Calculator />
      </Island>
    </Lesson>
  );
}
