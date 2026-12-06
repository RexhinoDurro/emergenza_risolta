'use client';

import { useEffect } from 'react';
import { enhance } from '@/lib/enhance';

/* Runs the progressive enhancements (fee for this hour, town search, bottom bar, forms, motion) once the page is live. */
export default function SiteBehaviour() {
  useEffect(() => { enhance(); }, []);
  return null;
}
