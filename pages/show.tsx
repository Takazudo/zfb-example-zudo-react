import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Details from "../components/Details";

export default function Page() {
  return (
    <Lesson slug="show">
      <Island when="load">
        <Details />
      </Island>
    </Lesson>
  );
}
