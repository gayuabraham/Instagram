import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import Store from "./Redux/Store";
import Routing from "./Routing/Routing";
import Bottom from "./Components/Footer/Bottom";

function App() {
  return (
    <Provider store={Store}>
  <BrowserRouter>
    <Routing />
    <Bottom />
  </BrowserRouter>
</Provider>

  );
}

export default App;
