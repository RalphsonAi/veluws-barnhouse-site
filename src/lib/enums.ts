// Plain string unions instead of Prisma `enum` (see prisma/schema.prisma for why).

export const BOOKING_TYPES = ["OVERNIGHT", "WORKSHOP"] as const;
export type BookingType = (typeof BOOKING_TYPES)[number];

export const TIME_SLOTS = ["FULL_DAY", "MORNING", "AFTERNOON"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

export const BOOKING_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BLOCK_SOURCES = ["AIRBNB_ICAL", "MANUAL"] as const;
export type BlockSource = (typeof BLOCK_SOURCES)[number];

export const SYNC_STATUSES = ["SUCCESS", "FAILURE"] as const;
export type SyncStatus = (typeof SYNC_STATUSES)[number];
