import About from "./components/About.jsx";
import Contacts from "./components/Contacts.jsx";
import Header from "./components/Header.jsx";
import Projects from "./components/Projects.jsx";
import Testimonails from "./components/Testimonails.jsx";

export default function App() {
  return (
    <div className="w-full overflow-hidden">
      <Header />
      <About/>
      <Projects/>
      <Testimonails/>
      <Contacts/>
    </div>
  );
}
