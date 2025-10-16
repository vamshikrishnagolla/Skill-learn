
import './index.css'
import handsomeman from '..//..//assets/handsomeman.png'

const Guidesection = () => (
    <div class="guide-section">
        <div class="guidecontent">
        <h2>Not Sure Where to Start?</h2>
        <h1>Let Us Guide You!</h1>
        <a href="/">Find Your Perfect Club Match!</a>
        </div>

        <div class="person">
        <div className='g'>
            <p>Answer a few quick questions, and we’ll recommend the club that suits you best. Let’s get started on your journey of learning, growing, and giving back!</p>
            <p class="name">Mr. Shawn<br/><small>Your Personal Assistant</small></p>
        </div>
            <img src={handsomeman} alt='person'/>

        </div>
  </div>
) 

 export default Guidesection