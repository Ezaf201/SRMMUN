export type InstitutionType = 'SRM' | 'NON_SRM';

export type StaffRole =
  | 'SUPER_ADMIN'
  | 'ADMIN'
  | 'REGISTRATION_TEAM'
  | 'FINANCE_TEAM'
  | 'MARKETING_TEAM';

export type RegistrationStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'FAILED'
  | 'CANCELLED'
  | 'REFUNDED';

export type PaymentStatus =
  | 'CREATED'
  | 'AUTHORIZED'
  | 'CAPTURED'
  | 'FAILED'
  | 'REFUNDED';

export interface SiteSettings {
  id: string;
  festName: string;
  editionYear: string;
  tagline: string;
  eventDateIso: string;
  venue: string;
  registrationOpen: boolean;
  contactEmail: string;
  contactPhone?: string;
  socialLinks: Record<string, string>;
}

export interface EventSummary {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  category: string;
  bannerImageUrl?: string;
  feePaise: number;
  capacity: number;
  remainingSpots?: number;
  registrationOpen: boolean;
  isFeatured: boolean;
  displayOrder: number;
}

export interface ParticipantRegistrationView {
  id: string;
  registrationCode: string;
  status: RegistrationStatus;
  fullName: string;
  email: string;
  phone: string;
  institutionType: InstitutionType;
  institutionName: string;
  srmRegistrationNumber?: string | null;
  collegeIdUploaded: boolean;
  emailVerifiedAt: string | null;
  amountPaise: number;
  createdAt: string;
  event: {
    id: string;
    title: string;
    slug: string;
    venue?: string;
    startsAt?: string;
    endsAt?: string;
  };
  payment?: {
    razorpayOrderId: string;
    status: PaymentStatus;
    amountPaise: number;
    currency: string;
  } | null;
  pass?: {
    qrToken: string;
    checkedIn: boolean;
    checkedInAt: string | null;
  } | null;
}
