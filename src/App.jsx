import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Categories from "./pages/Categories";
import Products from "./pages/Products";
import Sender from "./props/Sender";


const App = () => {

  const appData = {
    id: 1,
    name: "Hassan",
    email : "hassan@gmail.com"
  }


  return (
    <>
       <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Categories/>}></Route>
                <Route path="/products" element={<Products/>}></Route>
                <Route path="/sender" element={<Sender appObjData={appData} />}></Route>
            </Routes>
            <Footer/>
       </BrowserRouter>
    </>
  )
}

export default App;