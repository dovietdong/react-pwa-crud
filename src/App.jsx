import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PostForm from "./pages/PostForm";
import PostList from "./pages/PostList";
import CameraCapture from "./components/CameraCapture";
import ImagePicker from "./components/ImagePicker";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <h1>React PWA CRUD</h1>
        <div>
         <ImagePicker />
        </div>
        {/*<div>*/}
        {/*    <CameraCapture />*/}
        {/*</div>*/}
        <PostForm />
        <PostList />
        <h2>VERSION = 1.0.1</h2>
    </>
  )
}

export default App
