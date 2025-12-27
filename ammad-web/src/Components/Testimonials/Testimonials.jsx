import React, { useRef } from 'react';
import './Testimonials.css';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/user-1.png';
import user_2 from '../../assets/user-2.png';
import user_3 from '../../assets/user-3.png';
import user_4 from '../../assets/user-4.png';

const Testimonials = () => {
  const slider = useRef();
  const txRef = useRef(0);

  const slideForward = () => {
    if (txRef.current > -50) {
      txRef.current -= 25;
      slider.current.style.transform = `translateX(${txRef.current}%)`;
    }
  };

  const slideBackward = () => {
    if (txRef.current < 0) {
      txRef.current += 25;
      slider.current.style.transform = `translateX(${txRef.current}%)`;
    }
  };

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="Next" className='next-btn' onClick={slideForward} />
      <img src={back_icon} alt="Back" className='back-btn' onClick={slideBackward} />
      <div className="slider">
        <ul ref={slider}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_1} alt="User 1" />
                <div>
                  <h3>HAKLA</h3>
                  <span>Developer, INDIA</span>
                </div>
              </div>
              <p>
                hhhhhhhhaaaaaaaaaaaaihhhhhh bht maza arhhhhhhhhhhaaaaa haiiiiiiiiiiiii hehehehehehehehehehehehehehehehehe bakiiiiiii sab folloow kardoooo https/www.fsdfdfsdfd.com
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_2} alt="User 2" />
                <div>
                  <h3>NARUTO UZUMAKI</h3>
                  <span>Game Hokage, LEAF VILLAGE</span>
                </div>
              </div>
              <p>
                I never go back on my word… and this site proves it! Every pixel is a promise to level up your game. Believe it! This isn’t just a website! It’s your ninja path to greatness.
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_3} alt="User 3" />
                <div>
                  <h3>BAKI</h3>
                  <span>Gym Trainer Of Office Workers, JAPAN</span>
                </div>
              </div>
              <p>
                In Ammad's office, I don't just train—I dominate. Every rep, every drill, every drop of sweat is a declaration: I was born for this. Weakness doesn't walk through these doors, and neither do excuses.
              </p>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={user_4} alt="User 4" />
                <div>
                  <h3>IRON MAN</h3>
                  <span>Developer, INDIA</span>
                </div>
              </div>
              <p>
                My name's Tony Stark. I work like Stark builds tech—relentless, precise, and always one step ahead. In Ammad's office, I'm not just a game engineer, the prototype of discipline and style.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
