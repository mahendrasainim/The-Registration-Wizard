import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import PersonalInfoStep from './steps/PersonalInfoStep.jsx';
import AccountDetailsStep from './steps/AccountDetailsStep.jsx';
import ReviewStep from './steps/ReviewStep.jsx';
import ProgressBar from './ui/ProgressBar.jsx';

const RegistrationSchema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    dateOfBirth: z
      .string()
      .min(1, 'Date of birth is required')
      .refine((value) => {
        const dob = new Date(value);
        if (Number.isNaN(dob.getTime())) return false;
        const today = new Date();
        const ageDiff = today.getFullYear() - dob.getFullYear();
        const hasBirthdayPassed =
          today.getMonth() > dob.getMonth() ||
          (today.getMonth() === dob.getMonth() &&
            today.getDate() >= dob.getDate());
        const age = hasBirthdayPassed ? ageDiff : ageDiff - 1;
        return age >= 18;
      }, 'You must be at least 18 years old'),
    email: z
      .string()
      .min(1, 'Email is required')
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords must match',
    path: ['confirmPassword']
  });

const TOTAL_STEPS = 3;

const defaultValues = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  password: '',
  confirmPassword: ''
};

function RegistrationWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const methods = useForm({
    resolver: zodResolver(RegistrationSchema),
    defaultValues,
    mode: 'onChange'
  });

  const {
    handleSubmit,
    trigger,
    reset,
    formState: { isValid, isSubmitting, dirtyFields }
  } = methods;

  const onSubmit = (data) => {
    console.log('Final form data:', data);
    setIsSubmitted(true);
  };

  const goNext = async () => {
    let fieldsToValidate = [];
    if (currentStep === 1) {
      fieldsToValidate = ['firstName', 'lastName', 'dateOfBirth'];
    } else if (currentStep === 2) {
      fieldsToValidate = ['email', 'password', 'confirmPassword'];
    }
    const valid = await trigger(fieldsToValidate);
    if (valid) {
      setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
    }
  };

  const goBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const isLastStep = currentStep === TOTAL_STEPS;

  const isNextDisabled = () => {
    if (currentStep === 1) {
      return !(
        dirtyFields.firstName &&
        dirtyFields.lastName &&
        dirtyFields.dateOfBirth
      );
    }
    if (currentStep === 2) {
      return !(
        dirtyFields.email &&
        dirtyFields.password &&
        dirtyFields.confirmPassword
      );
    }
    return false;
  };

  if (isSubmitted) {
    return (
      <div className="wizard-container">
        <div className="wizard-card">
          <h1 className="wizard-title">Success!</h1>
          <p className="wizard-subtitle">
            Your registration is complete. You can now close this tab or start
            over.
          </p>
          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              reset(defaultValues);
            }}
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-container">
      <div className="wizard-card">
        <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />

        <h1 className="wizard-title">Registration Wizard</h1>
        <p className="wizard-subtitle">
          Step {currentStep} of {TOTAL_STEPS}
        </p>

        <FormProvider {...methods}>
          <form
            className="wizard-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            {currentStep === 1 && <PersonalInfoStep />}
            {currentStep === 2 && <AccountDetailsStep />}
            {currentStep === 3 && <ReviewStep />}

            <div className="wizard-actions">
              {currentStep > 1 && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={goBack}
                >
                  Back
                </button>
              )}

              {!isLastStep && (
                <button
                  type="button"
                  className="primary-btn"
                  onClick={goNext}
                  disabled={isNextDisabled()}
                >
                  Next
                </button>
              )}

              {isLastStep && (
                <button
                  type="submit"
                  className="primary-btn"
                  disabled={!isValid || isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

export default RegistrationWizard;

