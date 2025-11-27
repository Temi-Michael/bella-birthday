import React from "react";

const FinalMessage = ({ onContinue }) => {
  return (
    <div className="final-message">
      <h2>Happy Birthday, My Love!</h2>
      <p>
        Every note you've opened has been a little piece of my heart, leading up
        to this special message. You mean the world to me, and I'm so incredibly
        lucky to have you in my life. May your birthday be filled with as much
        joy and love as you bring into mine. I love you more than words can say,
        and you mean so much to me, and i mean it now and always. I love you
        baby!
      </p>
      <button onClick={onContinue} className="continue-btn">
        Continue the Jar
      </button>
    </div>
  );
};

export default FinalMessage;
