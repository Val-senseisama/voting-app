import React from "react";
import { useTheme } from "./providers/theme/ThemeContext";
import ProposalView from "./components/ProposalView";
import Navbar from "./components/Navbar";
import WalletView from "./components/WalletView";
import { useNavigation } from "./providers/theme/navigation/NavigationContext";
import { ToastContainer } from "react-toastify";

const Pages = () => {
  const { currentPage } = useNavigation();

  switch (currentPage) {
    case "/":
      return <ProposalView />;
    case "/wallet":
      return <WalletView />;
    default:
      return <div className="text-center"> Page Not Found</div>;
  }
}

const App: React.FC = () => {
  const { darkMode }  = useTheme();

  return (
    <>
     <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false}
      newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme={darkMode ? "dark" : "light"} />
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen  bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        <Navbar />
        <div className="max-w-screen-xl m-auto pt-16">
          <Pages />
        </div>
      </div>
    </div>
    </>
   
  );
};

export default App;
