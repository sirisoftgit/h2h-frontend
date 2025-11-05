import { useEffect, useState } from 'react';
import './App.css';
import MainController from './controller/main.controller';
import Sidebar from './components/ui/Sidebar';
import Footer from './components/ui/Footer';
import CopyrightBar from './components/ui/CopyrightBar';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(()=>{
    console.log(process.env.REACT_APP_BE_LINK)
    
  },[])
  return (
    <div className="App" style={{minHeight:'100vh',minWidth:'100vW',backgroundColor: '#DADADA',position:'relative'}}>
       <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`}></div>
      <main style={{paddingTop:'0px' , paddingBottom:'30px'}}>
        <MainController />
      </main>
      {/*<footer style={{position:'absolute',bottom:0,height: '30px',width:'100vW',backgroundColor: '#d10000ff'}}></footer>*/}
      
    <Footer/>
    </div>
  );
}

export default App;
