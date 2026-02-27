import React from 'react';
import { useFormContext } from 'react-hook-form';

function PersonalInfoStep() {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  return (
    <div className="step">
      <div className="field-group">
        <label htmlFor="firstName" className="field-label">
          First Name
        </label>
        <input
          id="firstName"
          type="text"
          className="field-input"
          placeholder="John"
          {...register('firstName')}
        />
        {errors.firstName && (
          <p className="field-error">{errors.firstName.message}</p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="lastName" className="field-label">
          Last Name
        </label>
        <input
          id="lastName"
          type="text"
          className="field-input"
          placeholder="Doe"
          {...register('lastName')}
        />
        {errors.lastName && (
          <p className="field-error">{errors.lastName.message}</p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="dateOfBirth" className="field-label">
          Date of Birth
        </label>
        <input
          id="dateOfBirth"
          type="date"
          className="field-input"
          {...register('dateOfBirth')}
        />
        {errors.dateOfBirth && (
          <p className="field-error">{errors.dateOfBirth.message}</p>
        )}
      </div>
    </div>
  );
}

export default PersonalInfoStep;

