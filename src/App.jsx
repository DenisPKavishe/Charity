// import './App.css'
// import HomePage from './Pages/Home/HomePage'
// import MissionPage from './Pages/Mission/Mission'
// import EventsPage from './Pages/Events/Events'
// import Footer from './Pages/Footer/Footer'
// import TestimonialCarousel from './Pages/Testimonials/Testimonials'
// import WhatsAppInvite from './Pages/Join/Join'
// import Contact from './Pages/Contact/Contact'
// import Upcoming from './Pages/Upcoming/Upcoming'

// function App() {

//   return (
//     <>
//       <HomePage />
//       <MissionPage />
//       <EventsPage />
//       <Upcoming />
//       <TestimonialCarousel />
//       <WhatsAppInvite />
//       <Contact />
//       <Footer />
//     </>
//   )
// }

// export default App



import './App.css'
import HomePage from './Pages/Home/HomePage'
import MissionPage from './Pages/Mission/Mission'
import EventsPage from './Pages/Events/Events'
import Footer from './Pages/Footer/Footer'
import TestimonialCarousel from './Pages/Testimonials/Testimonials'
import WhatsAppInvite from './Pages/Join/Join'
import Contact from './Pages/Contact/Contact'
import Upcoming from './Pages/Upcoming/Upcoming'

function App() {

  return (
    <>
      <div id="home">
        <HomePage />
      </div>
      <div id="mission">
        <MissionPage />
      </div>
      <div id="event">
        <EventsPage />
      </div>
      <div id="upcoming">
        <Upcoming />
      </div>
      <div id="testimonials">
        <TestimonialCarousel />
      </div>
      <WhatsAppInvite />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </>
  )
}

export default App