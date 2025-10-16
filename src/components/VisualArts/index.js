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
import './index.css'

const VisualArts = () => (
    <div className="visual-arts-section">
      <div className="visual-header">
        <h2><b>Visual Arts :</b> <span>Where Imagination Becomes Reality</span></h2>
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
            <h3>Painting Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Fateh Hussain</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>5.0</p>
                </div>
                </div>
                <p className='desc'>Explore the world of painting with water colors while mastering techniques.</p>
            </div>
            <div className="info">
              <div className='hours-container'> 
                  <img src={hours} alt="hours"/>
                  <p>5 hrs</p>
              </div>
              <div className='hours-container'> 
                  <img src={weeks} alt="hours"/>
                  <p>5 days</p>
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
            <h3>Photography Club </h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Sir Joseph John</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>5.0</p>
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
            <h3>Calligraphy Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Sharma</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.8</p>
                </div>
                </div>
                <p className='desc'>Dive into the timeless craft of calligraphy and lettering, combining tradition with modern techniques.</p>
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
            <h3> DIY Crafts Club</h3>
            <div className='instructor-container'>
                <div className='instr-rate-continer'>
                <p className="instructor">Khetan Mehta</p>
                <div className='rating-container'>
                  <img src={star} alt="star"/>
                  <p>4.4</p>
                </div>
                </div>
                <p className='desc'>Learn to make unique, functional, and decorative crafts using simple materials while fostering a sustainable approach.</p>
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


export default VisualArts
