import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import CounterComponent from './counter/CounterComponent'
import APICompoent from './APIComponents/APICompoent'
import HookComponent from './hook/HookComponent'
import Pagination from './Interview/Pagination'
import DesignPattern from './design_pattern/DesignPattern'
import ComponentMount from './Interview/ComponentMount'
import DebounceSearchComponent from './Interview/DebounceSearchComponent'
import ThrottlingScrollComponent from './Interview/ThrottlingScrollComponent'
import DropDownSelect from './Interview/DropDownSelect'
import LocalStorage from './Interview/LocalStorage'
import Ouput1 from './Interview/Ouput1'
import WeatherComponent from './Interview/WeatherComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <CounterComponent/> */}
    {/* <APICompoent/> */}
    {/* <HookComponent/> */}
    {/* <Pagination/> */}
    {/* <DesignPattern/> */}
     
    {/* <ComponentMount/> */}
    {/* <DebounceSearchComponent/> */}
    {/* <ThrottlingScrollComponent/> */}
    {/* <DropDownSelect/> */}
    {/* <LocalStorage/> */}
    {/* <Ouput1/> */}
    <WeatherComponent/>
    </>
  )
}

export default App
