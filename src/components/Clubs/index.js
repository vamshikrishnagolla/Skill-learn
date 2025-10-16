import Header2 from '../Header2' 
import './index.css'
import vector from '../../assets/Vector20.png'
import vector25 from '../../assets/Vector21.png'
import VisualArts from '../VisualArts'      
import PerformingArts from '../PerformingArts'
import DigitalndTech from '../DigitalandTech'
import Lifestyle from '../Lifestyle'
import PersonalDevlopment from '../personalDevlopment'
import Guidesection from '../Guidesection'
import Feed from '../Feed'
const Clubs =() => (
    <div className='front-page'>
        <Header2/>
        <div className='c'>
            <div className="club-categories-container text-center my-5">
                <h5 className="category-heading mb-4">OUR CLUB CATEGORIES</h5>
                <div className="categories">
                    <div className="category">
                    <span className="highlight visual">Visual</span> Arts
                    </div>
                    <div className="category">
                    <span className="highlight performing">Performing</span><br/> Arts
                    </div>
                    <div className="category">
                    <span className="highlight digital">Digital &<br/> Technology</span>
                    </div>
                    <div className="category">
                    <span className="highlight lifestyle">Lifestyle<br/></span> Wellness
                    </div>

                    <div className="category">
                    <span className="highlight professional">Professional<br/></span> Development
                    </div>

                    <div className="category">
                    <span className="highlight sports">SPORTS &<br/> FITNESS</span>
                    </div>

                    <div className="category">
                    Creative<br/> Artistic
                    </div>

                    <div className="category">
                    <span className="highlight tech">TECH</span>
                    </div>
                </div>
            </div>
            <div className='vectorr'>
                <img src={vector} alt=''/>
                <img src={vector25} alt='' className="vector25"/>
            </div>
            <Feed/>
            <VisualArts/>
            <PerformingArts/>
            <DigitalndTech/>
            <Lifestyle/>
            <PersonalDevlopment/>
            <Guidesection/>
        </div>
    </div>
)

export default Clubs