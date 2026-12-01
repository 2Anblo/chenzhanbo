import type { Metadata } from 'next'
import ResumePage from '@/components/ResumePage'
import { getResumeMetadata } from '@/lib/i18n/metadata'

export const metadata: Metadata = getResumeMetadata('en')

export default function ResumeRoute() {
  return <ResumePage />
}
