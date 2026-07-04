import './App.css';
import GamePage from './components/GamePage';
import {Routes , Route , Navigate, HashRouter} from 'react-router-dom';

function App() {
  return (
    <div className="App">
                    <h1 className='h'>Rock Paper Scissors</h1>
      <HashRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/game'/>}/>
        <Route path='/game' element={<GamePage/>}/>

      </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
 