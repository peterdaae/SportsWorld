import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AthleteListPage from './pages/AthleteListPage'
import { AthleteProvider } from './contexts/AthleteContext'
import './App.css'
import AddAthletePage from './pages/AddAthletePage'
import FinancePage from './pages/FinancePage'
import { FinanceProvider } from './contexts/FinanceContext'
import football from './assets/football.png';

function App() {
  return (
    //Basic implmentation of routing.
    <BrowserRouter>
      <div className='min-h-screen bg-slate-800'>

      
        <nav className='flex flex-col sm:flex-row justify-between w-screen h-15 items-center bg-slate-800'>
          <div className='flex flex-row items-center'>
            <img className='m-5 animate-spin [animation-duration:10s] w-10' src={football} alt="image"/>
            <h2 className=' text-amber-50 text-2xl'>Sports</h2>
            <span className='text-amber-50 text-2xl'>world</span>
          </div>
        
        {/* Link that route to the different "pages"*/}
          <div className='space-x-3'>
            <span className='text-amber-50'> | </span>
            <Link to={"/"} className='text-amber-50 hover:bg-slate-900 rounded-xl font-bold p-2'> Athletes </Link>
            <span className='text-amber-50'> | </span>
            <Link to={"/addAthlete"} className='text-amber-50 hover:bg-slate-900 rounded-xl font-bold p-2'>Register Athlete</Link>
            <span className='text-amber-50'> | </span>
            <Link to={"/finances"} className='text-amber-50 hover:bg-slate-900 rounded-xl font-bold p-2'> Finances </Link>
            <span className='text-amber-50 mr-5'> | </span>
          </div>

        </nav>

        {/* Wrapping the app with both providers ensures that Athlete 
        and Finance context values are accessible to all nested components */}
        <AthleteProvider>
          <FinanceProvider>
            <Routes>
              <Route path='/' element={
                <AthleteListPage
                />
              } />

              <Route path='/addAthlete' element={
                <AddAthletePage
                />
              } />


              <Route path='/finances' element={
                <FinancePage
                />
              } />

            </Routes>
          </FinanceProvider>
        </AthleteProvider>
      </div>
    </BrowserRouter>
  )
}

export default App
