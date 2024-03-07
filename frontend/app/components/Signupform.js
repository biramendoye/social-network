import React, { useState } from 'react';

const SignupForm = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
  };

  return (
    <div className="container">
      <header>Social Network Signup Form</header>
      <div className="progress-bar">
        <div className={`step ${currentStep === 1 ? 'active' : ''}`}>
          <p>Name</p>
          <div className="bullet"><span>1</span></div>
          <div className="check fas fa-check"></div>
        </div>
        <div className={`step ${currentStep === 2 ? 'active' : ''}`}>
          <p>Contact</p>
          <div className="bullet"><span>2</span></div>
          <div className="check fas fa-check"></div>
        </div>
        <div className={`step ${currentStep === 3 ? 'active' : ''}`}>
          <p>Birth</p>
          <div className="bullet"><span>3</span></div>
          <div className="check fas fa-check"></div>
        </div>
        <div className={`step ${currentStep === 4 ? 'active' : ''}`}>
          <p>Submit</p>
          <div className="bullet"><span>4</span></div>
          <div className="check fas fa-check"></div>
        </div>
      </div>
      <div className="form-outer">
        <form onSubmit={handleSubmit}>
          {/* Form pages */}
        </form>
      </div>
    </div>
  );
};

export default SignupForm;
