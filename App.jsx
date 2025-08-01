import ExpenseContainer from "./Components/ExpenseContainer";
import {BrowserRouter , Routes ,Route} from 'react-router-dom';

import Post from "./Post";
function App(){
  return(
    <>
    <BrowserRouter>
      <Routes>
        {/* <Route path='/' element={<Home/>}/> */}
        <Route path='/expense' element={<ExpenseContainer/>}/>
        <Route path='/user/:id' element={<Post/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App