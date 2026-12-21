import './App.css';
import { Provider } from 'react-redux';
import { mystore } from './reducers/store';
import { Main } from './components/main';
import { BrowserRouter } from 'react-router-dom';
import { Router } from './components/router';

function App() {
  return (
    <div className="App">
      <Provider store={mystore}>
        <BrowserRouter> <Main></Main>
        <Router></Router>
        </BrowserRouter>
       
      </Provider>
    </div>
  );
}

export default App;
