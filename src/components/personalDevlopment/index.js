import schoolboy from '..//..//assets/schoolboy.png'
import pausebutton from '..//..//assets/pausebutton.png'
import star from '..//..//assets/star.png'
import hours from '..//..//assets/hours.png'
import weeks from '..//..//assets/weeks.png'
import cetificate from '..//..//assets/cetificate.png'
import videoshoting from '..//..//assets/viedoshoting.png'
import paintingImage from '..//..//assets/paintingImage.png'
import calligrapy from '..//..//assets/calligrapy.png'
import craftclub from '..//..//assets/craftclub.png'


const PersonalDevlopment = () => (
    <div className="visual-arts-section">
      <div className="visual-header">
        <h2><b>Professional Development : </b> <span>Unlock Skills for Success</span></h2>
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
            <h3>Public Speaking</h3>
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
          <div className="image-container1">
            <img src={paintingImage} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Leadership Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Tomar Singh</p>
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
            <h3>Branding Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Ravi Golla </p>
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
          <div className="image-container3">
            <img src={calligrapy} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Management</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Naveen Kumar </p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn practical tools to manage your time effectively and increase productivity.</p>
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
          <div className="image-container4">
            <img src={craftclub} alt="Frontend Beginner" />
          </div>
          <button className="play-btn">
            <img 
                src={pausebutton}
                alt="pause icon" 
            />
            </button>

          <div className="content">
            <h3>Entrepreneurship</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Vikrant Bansal</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.5</p>
                </div>
                </div>
                <p className='desc'>Learn the fundamentals of starting, and scaling your own business or project..</p>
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


export default PersonalDevlopment;
