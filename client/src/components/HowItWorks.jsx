import React from 'react';
import { FiEdit, FiSearch, FiUserCheck, FiTruck } from 'react-icons/fi';
import { BsArrowRight } from 'react-icons/bs';

const steps = [
    {
        icon: <FiEdit />,
        title: '1. Report',
        desc: 'Lost something? Report it with details and images.'
    },
    {
        icon: <FiSearch />,
        title: '2. Search',
        desc: 'Found something? Report it so the owner can find it.'
    },
    {
        icon: <FiUserCheck />,
        title: '3. Connect',
        desc: 'Owners contact finders directly to verify ownership.'
    },
    {
        icon: <FiTruck />,
        title: '4. Return',
        desc: 'Arrange a safe meetup to return the item.'
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works-section">
            <h2 className="section-title">How it works - Simple steps</h2>
            <div className="steps-container">
                {steps.map((step, index) => (
                    <React.Fragment key={index}>
                        <div className="step-card">
                            <div className="step-icon">{step.icon}</div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-desc">{step.desc}</p>
                        </div>
                        {index < steps.length - 1 && <BsArrowRight className="step-arrow" />}
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
