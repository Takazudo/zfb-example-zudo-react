import { Island } from "@takazudo/zfb";
import { Lesson } from "../components/Shell";
import Cart from "../components/Cart";

export default function Page() {
  return (
    <Lesson slug="cart">
      <Island when="load">
        <Cart />
      </Island>
    </Lesson>
  );
}
