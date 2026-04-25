import React from 'react';
import { FiCheck, FiHelpCircle, FiFileText, FiShield } from 'react-icons/fi';
import './ValidateOwnership.css';

const ValidateOwnership = () => {
    return (
        <div className="validate-page-container">
            <div className="validate-content">
                {/* Left Sidebar - Stepper */}
                <div className="stepper-sidebar">
                    {/* Step 1 - Verified */}
                    <div className="vertical-step completed">
                        <div className="step-indicator-container">
                            <div className="step-circle">
                                <FiCheck size={24} />
                            </div>
                            <div className="step-line"></div>
                        </div>
                        <div className="step-content-box">
                            <div className="step-header">Step 1 Verify Identity(Email or OTP)</div>
                            <span className="step-status status-verified">Verified</span>
                        </div>
                    </div>

                    {/* Step 2 - Active */}
                    <div className="vertical-step active">
                        <div className="step-indicator-container">
                            <div className="step-circle">
                                <div style={{ width: '12px', height: '12px', backgroundColor: '#3b82f6', borderRadius: '50%' }}></div>
                            </div>
                            <div className="step-line"></div>
                        </div>
                        <div className="step-content-box">
                            <div className="step-header">Step 2 Provide Owernership Proof</div>
                            <div className="step-subheader">(Unique Identifying Details)</div>
                            <span className="step-status status-pending">Pending</span>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="vertical-step">
                        <div className="step-indicator-container">
                            <div className="step-circle">
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '4px solid #d1d5db' }}></div>
                            </div>
                            <div className="step-line"></div>
                        </div>
                        <div className="step-content-box">
                            <div className="step-header">Step 3 Answer the specific questions</div>
                            <div className="step-subheader">(Marks, password, custom identifiers)</div>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="vertical-step">
                        <div className="step-indicator-container">
                            <div className="step-circle">
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '4px solid #d1d5db' }}></div>
                            </div>
                        </div>
                        <div className="step-content-box">
                            <div className="step-header">Step 4 AI-Assisted Similarity</div>
                            <div className="step-subheader">(Score display)</div>
                        </div>
                    </div>
                </div>

                {/* Right Content - Form */}
                <div className="form-section">
                    <h2 className="form-header-title">Step 2: Provide Owqaership Proof</h2>

                    <form>
                        <div className="input-group">
                            <input type="text" className="input-with-icon" placeholder="Serial Number" />
                            <FiHelpCircle className="input-question-mark" />
                        </div>

                        <div className="input-group">
                            <input type="text" className="input-with-icon" placeholder="Purchase Date" />
                            <FiHelpCircle className="input-question-mark" />
                        </div>

                        <div className="input-group">
                            <input type="text" className="input-with-icon" placeholder="Original Owner Name" />
                            <FiHelpCircle className="input-question-mark" />
                        </div>

                        <div className="file-upload-box">
                            <div className="file-upload-text">
                                <FiFileText size={24} />
                                <span>Upload Receipt or Invoice</span>
                            </div>
                            <button type="button" className="browse-btn">Browse Files</button>
                        </div>

                        <button type="button" className="submit-btn">Continue</button>
                    </form>

                    <div className="privacy-notice">
                        <FiShield className="privacy-icon" />
                        <div className="privacy-text">
                            Your privacy and security are important us. All data to our encrypted and kept confidential.
                            <span className="privacy-subtext">By proceeding to agree of our Terms of Service and Privacy Policy</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ValidateOwnership;
