import './App.css'
import Counter from './component/Counter'

function App() {

  return (
    <>
      <h1 className='text-5xl font-bold'>Counter App</h1>
      <br />
      <Counter/>
      <br />
      <h1 className='text-2xl font-bold'>This counter count 0 to 10</h1>
    </>
  )
}

export default App
