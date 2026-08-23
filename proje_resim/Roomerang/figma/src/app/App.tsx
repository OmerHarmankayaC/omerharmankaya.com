import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  // Fills whatever surface it is mounted in (the phone mockup iframe on the
  // portfolio, or the full window when opened standalone). Every screen
  // already handles its own scrolling, so the shell must not add a second one.
  return (
    <div className="flex h-full w-full justify-center overflow-hidden bg-gray-100">
      <div className="h-full w-full max-w-[430px] overflow-hidden bg-white">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}
