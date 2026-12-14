import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Search from "../components/Search";

export default function Page() {
  return (
    <Lesson slug="search">
      <Island when="load">
        <Search />
      </Island>
    </Lesson>
  );
}
