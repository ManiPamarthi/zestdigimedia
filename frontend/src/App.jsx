import Footer from './comman/footer/footer'
import Header from './comman/header/header'
import HomeContent from './components/home-content/home-content'
import MidContent from './components/mid-content/mid-content'
import MidStrengths from './components/mid-strengths/mid-strengths'
import TechStack from './components/tech-stack/tech-stack';
import banner from "./assets/images/Banner.jpg";
import promote from "./assets/images/Promote.jpg";
import UserForm from './components/form/user-form'

function App() {
  return (
    <>
    <Header/>
    <HomeContent images={[banner]} />
    <TechStack/>
    <MidContent/>
    <MidStrengths/>
    <HomeContent images={[promote]} />
    <Footer/>
    </>
  )
}

export default App;
