'use server';

import { headers } from 'next/headers';

export default async function getClientIp() {
  const h = await headers();

  return (
    h.get('cf-connecting-ip') ??
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    h.get('x-real-ip') ??
    undefined
  );
}