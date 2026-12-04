export interface Candidate {
  id: string;
  name: string;
  email: string;
  secretNotes: string;
  ownerEmail: string;
}

export const candidatesDB: Candidate[] = [
  {
    id: "cand-101",
    name: "Alice Martin",
    email: "alice@candidat.com",
    secretNotes: "Salaire demandé : 65k€ - Très bon profil",
    ownerEmail: "userA@entreprise.com",
  },
  {
    id: "cand-202",
    name: "Bob Dupont",
    email: "bob@candidat.com",
    secretNotes: "Salaire demandé : 80k€ - Confidentiel",
    ownerEmail: "userB@entreprise.com",
  },
];

export async function findCandidateByIdAndOwner(
  candidateId: string,
  ownerEmail: string,
): Promise<Candidate | null> {
  const candidate = candidatesDB.find(
    (c) => c.id === candidateId && c.ownerEmail === ownerEmail,
  );

  return candidate ?? null;
}
