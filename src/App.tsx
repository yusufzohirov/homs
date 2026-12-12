import  { lazy } from 'react'
const All = lazy(() => import('./exam/All'))
function App() {
  return (
    <div>
      <All/>
    </div>
  )
}

export default App
