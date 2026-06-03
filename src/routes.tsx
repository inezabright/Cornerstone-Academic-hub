import { createBrowserRouter } from "react-router";
import Home from "./components/Home";
import CareerGuidance from "./components/CareerGuidance";
import PastPapers from "./components/PastPapers";
import Books from "./components/Books";
import PeerSupport from "./components/PeerSupport";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/career-guidance",
    Component: CareerGuidance,
  },
  {
    path: "/past-papers",
    Component: PastPapers,
  },
  {
    path: "/books",
    Component: Books,
  },
  {
    path: "/peer-support",
    Component: PeerSupport,
  },
]);
