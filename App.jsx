import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Home from './components/Home'
import './components/Style.css'
import Driver from './components/Driver'
import It from './components/It'
import Hr from './components/Hr/Hr'
import BookCab from './components/Hr/BookCab'
import ViewAll from './components/Hr/MyBook'
import Admin from './components/Admin/Admin'
import AddDriver from './components/Admin/AddDriver'
import ViewAlll from './components/Admin/ViewAlll'
function App(){
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/reg' element={<Register/>}/>
      <Route path='/log' element={<Login/>}/>
      <Route path='/' element={<Home/>}/>
      <Route path='/driver' element={<Driver/>}/>
      <Route path='/it' element={<It/>}/>
      <Route path='/Hr' element={<Hr/>}/>
      <Route path='/bcab' element={<BookCab/>}/>
      <Route path='/vall' element={<ViewAll/>}/>
      <Route path='/admin' element={<Admin/>}/>
      <Route path='/adddriver' element={<AddDriver/>}/>
      <Route path='/view' element={<ViewAlll/>}/>
    </Routes>
    </BrowserRouter>

    </>
  )
}
export default App