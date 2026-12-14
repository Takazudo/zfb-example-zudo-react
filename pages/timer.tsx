import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Timer from "../components/Timer";

export default function Page() {
  return (
    <Lesson slug="timer">
      <Island when="load">
        <Timer />
      </Island>
    </Lesson>
  );
}
