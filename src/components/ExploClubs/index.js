import schoolboy from '..//..//assets/schoolboy.png'
import pausebutton from '..//..//assets/pausebutton.png'
import star from '..//..//assets/star.png'
import hours from '..//..//assets/hours.png'
import weeks from '..//..//assets/weeks.png'
import cetificate from '..//..//assets/cetificate.png'
import videoshoting from '..//..//assets/viedoshoting.png'
import farmar from '..//..//assets/farmar.png'
import cricket from '..//..//assets/cricket.png'
import hulk from '..//..//assets/hulk.png'


import './index.css'

const ExploClubs = () => (
    <div className="visual-arts-section">
      <div className="visual-header">
        <h2>Explor Clubs</h2>
        <a href="/" className="view-all">View all</a>
      </div>

      <div className="club-cards">
        <div className="club-card">
          <div className="image-container">
            <img src={schoolboy} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Skecthing Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn the fundamentals of drawing, shading, and sketching from expert artists.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>2 hr</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>4 weeks</p>
              </div>
              <div className='hours-container'> 
                  <img src={cetificate} alt="hours"/>
                  <p>Certificate</p>
              </div>
            </div>
          </div>
          <div className="curve-border"></div>
        </div>


        <div className="club-card">
          <div className="image-container1 farmar">
            <img src={farmar} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Farming Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Neeraj Dewali </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn the fundamentals of drawing, shading, and sketching from expert artists.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>2 hr</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>4 weeks</p>
              </div>
              <div className='hours-container'> 
                  <img src={cetificate} alt="hours"/>
                  <p>Certificate</p>
              </div>
            </div>
          </div>
          <div className="curve-border"></div>
        </div>

        <div className="club-card">
          <div className="image-container2">
            <img src={videoshoting} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Skecthing Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Aditya Dhar Singh</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Capture stunning images with lessons on lighting, composition, and camera techniques.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>2 hr</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>4 weeks</p>
              </div>
              <div className='hours-container'> 
                  <img src={cetificate} alt="hours"/>
                  <p>Certificate</p>
              </div>
            </div>
          </div>
          <div className="curve-border"></div>
        </div>

        <div className="club-card">
          <div className="image-container3 cricket">
            <img src={cricket} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Cricket Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Verma Gopal</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Master cricket basics, from batting and bowling to team strategy, and enjoy the game with friends.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>2 hr</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>4 weeks</p>
              </div>
              <div className='hours-container'> 
                  <img src={cetificate} alt="hours"/>
                  <p>Certificate</p>
              </div>
            </div>
          </div>
          <div className="curve-border"></div>
        </div>

        <div className="club-card">
          <div className="image-container4 hulk">
            <img src={hulk} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Animtion Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn the fundamentals of drawing, shading, and sketching from expert artists.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>2 hr</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>4 weeks</p>
              </div>
              <div className='hours-container'> 
                  <img src={cetificate} alt="hours"/>
                  <p>Certificate</p>
              </div>
            </div>
          </div>
          <div className="curve-border"></div>
        </div>
      </div>
    </div>
  )


export default ExploClubs
