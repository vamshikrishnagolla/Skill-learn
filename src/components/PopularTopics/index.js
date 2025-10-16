import editing from '../../assets/editing.png'

import web from '../../assets/web.png'
import camera from '..//..//assets/camera.png'
import cameravector from '..//..//assets/cameravector.png'
import pen from '../../assets/pen.png'
import html from '../../assets/html.png'
import pink from '../../assets/pink.png'
import './index.css'


const PopularTopics = () => (
    <div className='container'>
        <h1 className='heading'>Popular Topics </h1>
      <div className='clubs-videos-container'>
          <div class="course-card">
            <img src={cameravector} alt="vector" class="vector" />
            <img src={camera} alt="icon" class="icon" />
            <p class="title">Freelancing & Client Management</p>
          </div>

          <div class="course-card">
            
            <img src={editing} alt="icon" class="editing" />
            <p class="title">Video Editing</p>
          </div>


          <div class="course-card">
            
            <img src={web} alt="icon"class="web"/>
            <p class="title">Web Development</p>
          </div>

          <div class="course-card">
           
            <img src={pen} alt="icon" class="pen" />
            <p class="title">Graphic Designing</p>
          </div>

          <div class="course-card">
            
            <img src={html} alt="icon" class="html" />
            <p class="title">Coding & AI/ML/</p>
          </div>

          <div class="course-card">
            
            <img src={pink} alt="icon" class="pink" />
            <p class="title">3D Printing</p>
          </div>

      </div>
    </div>
)

export default PopularTopics