

import Vector20 from '../../assets/Vector20.png'
import Vector22 from '../../assets/Vector22.png'
import targetarrow3d from '../../assets/targetarrow3d.png'
import checkicon from '../../assets/checkicon.png'
import goldmedal from '../../assets/goldmedal.png'
import personHoldingBook from '../../assets/personHoldingBook.png'
import Vector21 from '../../assets/Vector21.png'
import Group1 from '../../assets/Group1.png'
import Group2 from '../../assets/Group2.png'
import Group3 from '../../assets/Group3.png'
import Group4 from '../../assets/Group4.png'
import Group5 from '../../assets/Group5.png'
import Group6 from '../../assets/Group6.png'
import manish from '../../assets/manish.png'

import venka from '..//..//assets/venka.png'
import greenvenka from '..//..//assets/greenvenka.png'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './index.css'


const ExplorClubs = () => (
    
    <div className='explore-clubs-continar'>  
      <img src={Vector20} alt="vector" className='vector20'/>
      <div className='vector-22-container'><img src={Vector22} alt="vector" className='vector20'/></div>
        <div className='stemclub-container'>
          <h1 className='heading2'>How STEM CLUB works</h1>
          <div className='clubs'>
            <div className='clubs-boxes'>
              <div class="target-container">
                <div class="circle"></div>
                <img src={targetarrow3d} alt="Target" class="target-img" />
              </div>
              <h1 className='heading3'>Choose Your Club</h1>
              <p className='descriation'>Browse your diverse clubs and pick the one that resonates with your passion.</p>
            </div>
            <div className='venka'>
              <img src={venka} alt="venka"/>
            </div>
            <div className='clubs-boxes2'>
              <div class="target-container">
                <div class="circle"></div>
                <img src={checkicon} alt="Target" class="target-img" />
              </div>
              <h1 className='heading3'>Complete Your Social Task</h1>
              <p className='descriation'>Instend of playing money, each club has a meaning full task to complete, designed to benfit your community and the environment.</p>
            </div>
            <div className='greenvenka'>
              <img src={greenvenka} alt="venka"/>
            </div>
            <div className='clubs-boxes3'>
              <div class="target-container">
                <div class="circle"></div>
                <img src={personHoldingBook} alt="Target" class="target-img" />
              </div>
              <h1 className='heading3'>Learn and Grow</h1>
              <p className='descriation'>Access video tutorials, downloadable guides, and handsome projects with other learners. practice your skills and make progress while receiving instructor feedback.</p>
            </div>
            <div className='venka'>
              <img src={venka} alt="venka"/>
            </div>
            <div className='clubs-boxes4'>
              <div class="target-container">
                <div class="circle"></div>
                <img src={goldmedal} alt="Target" class="target-img" />
              </div>
              <h1 className='heading3'>Earn Certificate</h1>
              <p className='descriation'>Upon completing the course and your social task, showcase your skills with the certificates of completion, a symbol of your dedication and community contribution.</p>
            </div>
          </div>
          <img src={Vector21} alt="vector21" className='vector21'/>
        </div>
        <div className='community-container'> 
            <div className='heading-container'> 
                <h1 className='heading'>Stories from Our Community</h1>
                <img src={Vector21} alt="vector21"/>
            </div>
            <div className='leaders-container'>
                <div className='about-leader'>
                    <img src={Group1} alt="leader"/>
                    <h3>Natalia Gara</h3>
                    <p>Painting Club</p>
                </div>
                <div className='about-leader'>
                    <img src={Group2} alt="leader"/>
                    <h3>Bhanu Priya</h3>
                    <p>Branding Club</p>
                </div>
                <div className='about-leader'>
                    <img src={Group3} alt="leader"/>
                    <h3>Mahesh Babu</h3>
                    <p>Acting Club</p>
                </div>
                <div className='about-leader'>
                    <img src={Group4} alt="leader"/>
                    <h3>Shah Alam Shah</h3>
                    <p>Music Club</p>
                </div>
                <div className='about-leader'>
                    <img src={Group5} alt="leader"/>
                    <h3>Michael Singh</h3>
                    <p>Development Club</p>
                </div>
                <div className='about-leader'>
                    <img src={Group6} alt="leader"/>
                    <h3>Nidhi Nagpal</h3>
                    <p>Designing Club</p>
                </div>
            </div>
        </div>
        <div id="testimonialCarousel" className="carousel slide my-5" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="container d-flex flex-column flex-md-row align-items-center justify-content-center text-center text-md-start gap-4 py-5">
              <div className="col-md-4 text-center">
                <img
                  src={manish}
                  alt="Manish Singh"
                  className="testimonial-img"
                />
              </div>
              <div className="col-md-7">
                <div className="quote-mark">,,</div>
                <p className="fs-5 fw-semibold text-dark">
                  STEM CLUB gave me more than skills—it gave me purpose. I learned to sketch without paying fees,
                  just by giving back through community acts. Now, I have a path, pride in my art,
                  and a deeper connection to my community.
                </p>
                <h5 className="text-primary fw-bold mt-3 mb-1">Manish Singh</h5>
                <p className="text-muted">Professional Designer, Designing Club</p>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="container d-flex flex-column flex-md-row align-items-center justify-content-center text-center text-md-start gap-4 py-5">
              <div className="col-md-4 text-center">
                <img
                  src={require("../../assets/Group3.png")}
                  alt="Mahesh Babu"
                  className="testimonial-img"
                />
              </div>
              <div className="col-md-7">
                <div className="quote-mark">“</div>
                <p className="fs-5 fw-semibold text-dark">
                  I joined the Acting Club and found a family. Every session brought new creativity,
                  teamwork, and joy. It’s not just about acting—it’s about expressing yourself.
                </p>
                <h5 className="text-primary fw-bold mt-3 mb-1">Mahesh Babu</h5>
                <p className="text-muted">Actor, Acting Club</p>
              </div>
            </div>
          </div>

        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon  rounded-circle p-3" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#testimonialCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon  rounded-circle p-3" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );

export default ExplorClubs;
