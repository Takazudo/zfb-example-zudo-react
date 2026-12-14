import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Counter from "../components/Counter";

export default function Page() {
  return (
    <Lesson slug="counter">
      <Island when="load">
        <Counter />
      </Island>
    </Lesson>
  );
}
