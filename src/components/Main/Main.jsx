import React, { useContext } from 'react';
import { Context } from '../../context/context';  // Adjust path if needed
import { assets } from '../../assets/assets';
import './Main.css';

const Main = () => {
  const {
    onSent,
    recentPrompts,
    showResult,
    loading,
    resultData,
    input,
    setInput
  } = useContext(Context);

  const handleSend = () => {
    if (input.trim()) {
      onSent(input);
      setInput(""); // Clear input after sending
    }
  };

  return (
    <div className="main">
      <div className="nav">
        <p>Beast-AI</p>
        <img src={assets.user_icon} alt="User icon" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p><span>Hello.. Vatsal</span></p>
              <p>How can I assist you today?</p>
            </div>

            <div className="cards">
              <div className="card" onClick={() => setInput("Suggest beautiful places to see on an upcoming road trip")}>
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card" onClick={() => setInput("Summarize concept of urban planning")}>
                <p>Summarize concept of urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card" onClick={() => setInput("Weather report of my area for next few days")}>
                <p>Weather report of my area for next few days</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card" onClick={() => setInput("DSA 100 days roadmap")}>
                <p>DSA 100 days roadmap</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
            
          </>
        ) : (
          <div className='result'>
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompts}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading 
              ?<div className='loader'>
                <hr />
                <hr />
                <hr />
                </div>
                :     <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
            }
      
            </div>
          </div>
        )}
        <br></br>

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter a prompt..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <div>
              <img src={assets.gallery_icon} alt="Gallery" />
              <img src={assets.mic_icon} alt="Mic" />
              <img onClick={handleSend} src={assets.send_icon} alt="Send" />
            </div>
          </div>

          {loading && <p className="bottom-info">Loading...</p>}

          <p className="bottom-info">
            This AI may display inaccurate info, including about people, places, or facts. It should not be used as a sole source of information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
