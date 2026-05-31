import { FormEvent, useState } from 'react';

import { ApiClientError, submitLead } from '@/services/api';
import type { LeadRequest } from '@/types';

interface LeadFormState {
  name: string;
  phone: string;
  callbackTime: string;
}

interface FieldErrors {
  name?: string;
  phone?: string;
}

interface UseLeadFormResult {
  form: LeadFormState;
  fieldErrors: FieldErrors;
  isSubmitting: boolean;
  submitError: string | null;
  successMessage: string | null;
  setName: (value: string) => void;
  setPhone: (value: string) => void;
  setCallbackTime: (value: string) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

function validateForm(form: LeadFormState): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedName = form.name.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  const cleanedPhone = form.phone.replace(/[\s\-().]/g, '');
  if (!/^\+?\d{7,15}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid phone number';
  }

  return errors;
}

export function useLeadForm(): UseLeadFormResult {
  const [form, setForm] = useState<LeadFormState>({
    name: '',
    phone: '',
    callbackTime: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    const errors = validateForm(form);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    const payload: LeadRequest = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      callback_time: form.callbackTime.trim() || undefined,
    };

    setIsSubmitting(true);

    try {
      const response = await submitLead(payload);
      setSuccessMessage(response.message);
      setForm({ name: '', phone: '', callbackTime: '' });
      setFieldErrors({});
    } catch (err) {
      const message =
        err instanceof ApiClientError
          ? err.message
          : 'Unable to submit your request. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    fieldErrors,
    isSubmitting,
    submitError,
    successMessage,
    setName: (value) => setForm((prev) => ({ ...prev, name: value })),
    setPhone: (value) => setForm((prev) => ({ ...prev, phone: value })),
    setCallbackTime: (value) => setForm((prev) => ({ ...prev, callbackTime: value })),
    handleSubmit,
  };
}
