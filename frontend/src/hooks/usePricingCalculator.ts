import { useCallback, useEffect, useRef, useState } from 'react';

import { ApiClientError, calculatePrice } from '@/services/api';
import type { CalculateResponse } from '@/types';

const DEBOUNCE_MS = 350;

interface UsePricingCalculatorResult {
  areaSqm: string;
  lightFixtures: string;
  result: CalculateResponse | null;
  isCalculating: boolean;
  error: string | null;
  setAreaSqm: (value: string) => void;
  setLightFixtures: (value: string) => void;
}

function isValidArea(value: string): boolean {
  const parsed = Number(value);
  return value !== '' && !Number.isNaN(parsed) && parsed > 0 && parsed <= 500;
}

function isValidFixtures(value: string): boolean {
  const parsed = Number(value);
  return value !== '' && Number.isInteger(parsed) && parsed >= 0 && parsed <= 50;
}

export function usePricingCalculator(): UsePricingCalculatorResult {
  const [areaSqm, setAreaSqm] = useState('20');
  const [lightFixtures, setLightFixtures] = useState('2');
  const [result, setResult] = useState<CalculateResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const runCalculation = useCallback(async (area: string, fixtures: string) => {
    if (!isValidArea(area) || !isValidFixtures(fixtures)) {
      setResult(null);
      setError(null);
      setIsCalculating(false);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsCalculating(true);
    setError(null);

    try {
      const response = await calculatePrice({
        area_sqm: Number(area),
        light_fixtures: Number(fixtures),
      });

      if (!controller.signal.aborted) {
        setResult(response);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        const message =
          err instanceof ApiClientError
            ? err.message
            : 'Unable to calculate price. Please check your connection.';
        setError(message);
        setResult(null);
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsCalculating(false);
      }
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void runCalculation(areaSqm, lightFixtures);
    }, DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [areaSqm, lightFixtures, runCalculation]);

  return {
    areaSqm,
    lightFixtures,
    result,
    isCalculating,
    error,
    setAreaSqm,
    setLightFixtures,
  };
}
