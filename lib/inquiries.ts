"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";

export type Inquiry = {
  id: string;
  cottageId: string;
  cottageName: string;
  ownerId: string;
  name: string;
  email: string;
  phone?: string;
  startDate?: string;
  endDate?: string;
  message: string;
  createdAt?: unknown;
};

export async function saveOwnerContact(ownerId: string, email: string) {
  if (!ownerId || !email) return;

  await setDoc(
    doc(db, "ownerContacts", ownerId),
    {
      email,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function createInquiry(
  data: Omit<Inquiry, "id" | "createdAt">
) {
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) => value !== undefined && value !== ""
    )
  );

  await addDoc(collection(db, "inquiries"), {
    ...cleanData,
    createdAt: serverTimestamp(),
  });
}

function createdAtMillis(value: unknown): number {
  if (
    typeof value === "object" &&
    value !== null &&
    "toMillis" in value &&
    typeof (value as { toMillis?: unknown }).toMillis === "function"
  ) {
    return (value as { toMillis: () => number }).toMillis();
  }

  if (
    typeof value === "object" &&
    value !== null &&
    "seconds" in value &&
    typeof (value as { seconds?: unknown }).seconds === "number"
  ) {
    return (value as { seconds: number }).seconds * 1000;
  }

  return 0;
}

export async function getOwnerInquiries(
  ownerId: string
): Promise<Inquiry[]> {
  const inquiriesQuery = query(
    collection(db, "inquiries"),
    where("ownerId", "==", ownerId)
  );

  const snap = await getDocs(inquiriesQuery);

  return snap.docs
    .map((item) => ({
      id: item.id,
      ...(item.data() as Omit<Inquiry, "id">),
    }))
    .sort(
      (a, b) =>
        createdAtMillis(b.createdAt) -
        createdAtMillis(a.createdAt)
    );
}

export async function removeInquiry(inquiryId: string) {
  await deleteDoc(doc(db, "inquiries", inquiryId));
}
