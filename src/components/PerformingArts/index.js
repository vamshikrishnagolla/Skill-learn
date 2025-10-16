
import pausebutton from '..//..//assets/pausebutton.png'
import star from '..//..//assets/star.png'
import hours from '..//..//assets/hours.png'
import weeks from '..//..//assets/weeks.png'
import cetificate from '..//..//assets/cetificate.png'
import theater from '..//..//assets/theater.png'
import spoken from '..//..//assets/spoken.png'
import dancing from '..//..//assets/dancing.png'
import singer from '..//..//assets/singer.png'
import band from '..//..//assets/band.png'


const PerformingArts = () => (
    <div className="visual-arts-section">
      <div className="visual-header">
        <h2><b>Performing Arts :  </b> <span>Express, Inspire, Connect</span></h2>
        <a href="/" className="view-all">View all</a>
      </div>

      <div className="club-cards">
        <div className="club-card">
          <div className="image-container singer">
            <img src={singer} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Singing Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Find your voice, learn techniques, and share your music.</p>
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
          <div className="image-container1 dancing">
            <img src={dancing} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Dancing Club</h3>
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
          <div className="image-container2 theater">
            <img src={theater} alt="Frontend Beginner " />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Theater Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Bring stories to life through acting and stagecraft.</p>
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
          <div className="image-container3 band">
            <img src={band} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Instrumental Club</h3>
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
          <div className="image-container4 spoken">
            <img src={spoken} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Spoken Word</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Harness the power of words to inspire and engage.</p>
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


export default PerformingArts
