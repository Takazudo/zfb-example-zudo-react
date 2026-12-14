import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Vote from "../components/Vote";

export default function Page() {
  return (
    <Lesson slug="islands">
      <p>朝と夜、読書に向くのは？</p>
      <Island when="load">
        <Vote name="朝" />
      </Island>
      <Island when="load">
        <Vote name="夜" />
      </Island>
    </Lesson>
  );
}
