import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      {/* Mobile Frame */}
      <div className="w-[375px] h-[812px] bg-white shadow-2xl overflow-hidden">
        <RouterProvider router={router} />
      </div>
    </div>
  );
}