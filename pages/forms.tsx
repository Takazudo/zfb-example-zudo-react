import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Profile from "../components/Profile";

export default function Page() {
  return (
    <Lesson slug="forms">
      <Island when="load">
        <Profile />
      </Island>
    </Lesson>
  );
}
