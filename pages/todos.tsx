import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Todos from "../components/Todos";

export default function Page() {
  return (
    <Lesson slug="todos">
      <Island when="load">
        <Todos />
      </Island>
    </Lesson>
  );
}
