import Home from "./Home";
import About from "./About";
import Homeclass from "./Classcomponents/Homeclass";

import Props from "./Props";

function App() {
  let name = "Nithish";
  let age = 22;
  return (
    <>
     <h1>Hello Everyone!</h1>
     <h3>Welcome to react</h3>
     <Home />
     <Homeclass />
     <About />
     <Contactclass />
    <Props fn = {name} age = {age} />
    </>
  )
}
export default App;