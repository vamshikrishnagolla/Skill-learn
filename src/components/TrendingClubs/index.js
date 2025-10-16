import anlysis from '..//..//assets/anlysis.png'
import pausebutton from '..//..//assets/pausebutton.png'
import star from '..//..//assets/star.png'
import hours from '..//..//assets/hours.png'
import weeks from '..//..//assets/weeks.png'
import cetificate from '..//..//assets/cetificate.png'
import branding from '..//..//assets/branding.png'
import graphic from '..//..//assets/graphic.png'
import gameing from '..//..//assets/gameing.png'
import ui from '..//..//assets/ui.png'

const TrendingClubs = () => (
    <div className="visual-arts-section">
      <div className="visual-header">
        <h2>Trending Clubs</h2>
        <a href="/" className="view-all">View all</a>
      </div>

      <div className="club-cards">
        <div className="club-card">
          <div className="image-container ui">
            <img src={ui} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>UI/UX Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravikant Rathore</p>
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
          <div className="image-container1 anlysis">
            <img src={anlysis} alt="Frontend Beginner " />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Analysis Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Neeraj Diwedi</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn sustainable farming basics, from soil prep to planting, and grow.</p>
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
          <div className="image-container2 branding">
            <img src={branding} alt="Frontend Beginner " />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Branding Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Verma Gopal</p>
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
          <div className="image-container3 graphic">
            <img src={graphic} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Graphic Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Sir Joseph John</p>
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
          <div className="image-container4 gameing">
            <img src={gameing} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Gaming Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Aditya Dhar Singh</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn animation basics, from character movement to bring your ideas to life.</p>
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


export default TrendingClubs
