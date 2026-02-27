import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';

function AccountDetailsStep() {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="step">
      <div className="field-group">
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="field-input"
          placeholder="you@example.com"
          {...register('email')}
        />
        {errors.email && (
          <p className="field-error">{errors.email.message}</p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="password" className="field-label">
          Password
        </label>
        <div className="password-wrapper">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            className="field-input"
            placeholder="At least 8 characters"
            {...register('password')}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.password && (
          <p className="field-error">{errors.password.message}</p>
        )}
      </div>

      <div className="field-group">
        <label htmlFor="confirmPassword" className="field-label">
          Confirm Password
        </label>
        <div className="password-wrapper">
          <input
            id="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            className="field-input"
            placeholder="Re-enter your password"
            {...register('confirmPassword')}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirm((prev) => !prev)}
          >
            {showConfirm ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="field-error">{errors.confirmPassword.message}</p>
        )}
      </div>
    </div>
  );
}

export default AccountDetailsStep;

