import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Recovery from "../components/Recovery";

export default function Page() {
  return (
    <Lesson slug="error">
      <Island when="load">
        <Recovery />
      </Island>
    </Lesson>
  );
}
