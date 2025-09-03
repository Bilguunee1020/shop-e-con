import { Header } from "./Header";
import { Discover } from "./discover";

import { NextPage } from "./DragiinPage";
import { Homeproduct } from "./Homeproduct";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 ">
      <Header />
      <Discover />
      <Homeproduct />
      {/* <NextPage /> */}
    </div>
  );
}
