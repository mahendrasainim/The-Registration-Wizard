import React from 'react';
import { useFormContext } from 'react-hook-form';

function ReviewStep() {
  const { getValues } = useFormContext();
  const values = getValues();

  return (
    <div className="step">
      <h2 className="step-title">Review your details</h2>
      <p className="step-description">
        Please double-check the information below before submitting.
      </p>

      <div className="review-grid">
        <div className="review-item">
          <span className="review-label">First Name</span>
          <span className="review-value">{values.firstName || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Last Name</span>
          <span className="review-value">{values.lastName || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Date of Birth</span>
          <span className="review-value">{values.dateOfBirth || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Email</span>
          <span className="review-value">{values.email || '-'}</span>
        </div>
      </div>

      <p className="review-note">
        Your password is not displayed here for security reasons, but it will be
        submitted.
      </p>
    </div>
  );
}

export default ReviewStep;

