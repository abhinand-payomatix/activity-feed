import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import ActivityFeed from "./components/activityFeed/ActivityFeed";

function App() {


  return (
    <>
      <div className="card">
        <ActivityFeed />
      </div>
    </>
  )
}


export default App;